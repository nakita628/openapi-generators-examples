import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const XmlStringMaxLen19Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))

export type XmlStringMaxLen19 = v.InferOutput<typeof XmlStringMaxLen19Schema>

export const ResourceContentionFaultSchema = v.any()

export type ResourceContentionFault = v.InferOutput<typeof ResourceContentionFaultSchema>

export const ServiceLinkedRoleFailureSchema = v.any()

export type ServiceLinkedRoleFailure = v.InferOutput<typeof ServiceLinkedRoleFailureSchema>

export const AttachLoadBalancerTargetGroupsResultTypeSchema = v.partial(v.object({}))

export type AttachLoadBalancerTargetGroupsResultType = v.InferOutput<
  typeof AttachLoadBalancerTargetGroupsResultTypeSchema
>

export const XmlStringMaxLen511Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(511))

export type XmlStringMaxLen511 = v.InferOutput<typeof XmlStringMaxLen511Schema>

export const AttachLoadBalancersResultTypeSchema = v.partial(v.object({}))

export type AttachLoadBalancersResultType = v.InferOutput<
  typeof AttachLoadBalancersResultTypeSchema
>

export const XmlStringMaxLen255Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type XmlStringMaxLen255 = v.InferOutput<typeof XmlStringMaxLen255Schema>

export const AttachTrafficSourcesResultTypeSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type AttachTrafficSourcesResultType = v.InferOutput<
  typeof AttachTrafficSourcesResultTypeSchema
>

export const TrafficSourceIdentifierSchema = v.pipe(
  v.object({
    Identifier: v.intersect([
      XmlStringMaxLen511Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Identifies the traffic source.</p> <p>For Application Load Balancers, Gateway Load Balancers, Network Load Balancers, and VPC Lattice, this will be the Amazon Resource Name (ARN) for a target group in this account and Region. For Classic Load Balancers, this will be the name of the Classic Load Balancer in this account and Region.</p> <p>For example: </p> <ul> <li> <p>Application Load Balancer ARN: <code>arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/1234567890123456</code> </p> </li> <li> <p>Classic Load Balancer name: <code>my-classic-load-balancer</code> </p> </li> <li> <p>VPC Lattice ARN: <code>arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-1234567890123456</code> </p> </li> </ul> <p>To get the ARN of a target group for a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer, or the name of a Classic Load Balancer, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operations.</p> <p>To get the ARN of a target group for VPC Lattice, use the VPC Lattice <a href="https://docs.aws.amazon.com/vpc-lattice/latest/APIReference/API_GetTargetGroup.html">GetTargetGroup</a> API operation.</p>',
        ),
      ),
    ]),
    Type: v.optional(
      v.intersect([
        XmlStringMaxLen511Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Identifying information for a traffic source.'),
)

export type TrafficSourceIdentifier = v.InferOutput<typeof TrafficSourceIdentifierSchema>

export const XmlStringMaxLen64Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type XmlStringMaxLen64 = v.InferOutput<typeof XmlStringMaxLen64Schema>

export const XmlStringSchema = v.string()

export type XmlString = v.InferOutput<typeof XmlStringSchema>

export const FailedScheduledUpdateGroupActionRequestSchema = v.pipe(
  v.object({
    ScheduledActionName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the scheduled action.')),
    ]),
    ErrorCode: v.optional(
      v.intersect([XmlStringMaxLen64Schema, v.pipe(v.any(), v.description('The error code.'))]),
    ),
    ErrorMessage: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The error message accompanying the error code.')),
      ]),
    ),
  }),
  v.description('Describes a scheduled action that could not be created, updated, or deleted.'),
)

export type FailedScheduledUpdateGroupActionRequest = v.InferOutput<
  typeof FailedScheduledUpdateGroupActionRequestSchema
>

export const FailedScheduledUpdateGroupActionRequestsSchema = v.array(
  FailedScheduledUpdateGroupActionRequestSchema,
)

export type FailedScheduledUpdateGroupActionRequests = v.InferOutput<
  typeof FailedScheduledUpdateGroupActionRequestsSchema
>

export const BatchDeleteScheduledActionAnswerSchema = v.partial(
  v.object({
    FailedScheduledActions: v.intersect([
      FailedScheduledUpdateGroupActionRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the scheduled actions that could not be deleted, including an error message.',
        ),
      ),
    ]),
  }),
)

export type BatchDeleteScheduledActionAnswer = v.InferOutput<
  typeof BatchDeleteScheduledActionAnswerSchema
>

export const BatchPutScheduledUpdateGroupActionAnswerSchema = v.partial(
  v.object({
    FailedScheduledUpdateGroupActions: v.intersect([
      FailedScheduledUpdateGroupActionRequestsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the scheduled actions that could not be created or updated, including an error message.',
        ),
      ),
    ]),
  }),
)

export type BatchPutScheduledUpdateGroupActionAnswer = v.InferOutput<
  typeof BatchPutScheduledUpdateGroupActionAnswerSchema
>

export const TimestampTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampType = v.InferOutput<typeof TimestampTypeSchema>

export const AutoScalingGroupMinSizeSchema = v.pipe(v.number(), v.integer())

export type AutoScalingGroupMinSize = v.InferOutput<typeof AutoScalingGroupMinSizeSchema>

export const AutoScalingGroupMaxSizeSchema = v.pipe(v.number(), v.integer())

export type AutoScalingGroupMaxSize = v.InferOutput<typeof AutoScalingGroupMaxSizeSchema>

export const AutoScalingGroupDesiredCapacitySchema = v.pipe(v.number(), v.integer())

export type AutoScalingGroupDesiredCapacity = v.InferOutput<
  typeof AutoScalingGroupDesiredCapacitySchema
>

export const ScheduledUpdateGroupActionRequestSchema = v.pipe(
  v.object({
    ScheduledActionName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the scaling action.')),
    ]),
    StartTime: v.optional(
      v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
          ),
        ),
      ]),
    ),
    EndTime: v.optional(
      v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time for the recurring schedule to end, in UTC.'),
        ),
      ]),
    ),
    Recurrence: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
          ),
        ),
      ]),
    ),
    MinSize: v.optional(
      v.intersect([
        AutoScalingGroupMinSizeSchema,
        v.pipe(v.any(), v.description('The minimum size of the Auto Scaling group.')),
      ]),
    ),
    MaxSize: v.optional(
      v.intersect([
        AutoScalingGroupMaxSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of the Auto Scaling group.')),
      ]),
    ),
    DesiredCapacity: v.optional(
      v.intersect([
        AutoScalingGroupDesiredCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
          ),
        ),
      ]),
    ),
    TimeZone: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
  ),
)

export type ScheduledUpdateGroupActionRequest = v.InferOutput<
  typeof ScheduledUpdateGroupActionRequestSchema
>

export const AlreadyExistsFaultSchema = v.any()

export type AlreadyExistsFault = v.InferOutput<typeof AlreadyExistsFaultSchema>

export const LimitExceededFaultSchema = v.any()

export type LimitExceededFault = v.InferOutput<typeof LimitExceededFaultSchema>

export const CancelInstanceRefreshAnswerSchema = v.pipe(
  v.partial(
    v.object({
      InstanceRefreshId: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' }] }),
)

export type CancelInstanceRefreshAnswer = v.InferOutput<typeof CancelInstanceRefreshAnswerSchema>

export const ActiveInstanceRefreshNotFoundFaultSchema = v.any()

export type ActiveInstanceRefreshNotFoundFault = v.InferOutput<
  typeof ActiveInstanceRefreshNotFoundFaultSchema
>

export const CompleteLifecycleActionAnswerSchema = v.partial(v.object({}))

export type CompleteLifecycleActionAnswer = v.InferOutput<
  typeof CompleteLifecycleActionAnswerSchema
>

export const LaunchTemplateNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
  v.minCodePoints(3),
  v.maxCodePoints(128),
)

export type LaunchTemplateName = v.InferOutput<typeof LaunchTemplateNameSchema>

export const LaunchTemplateSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      LaunchTemplateId: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          ),
        ),
      ]),
      LaunchTemplateName: v.intersect([
        LaunchTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
          ),
        ),
      ]),
      Version: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  ),
)

export type LaunchTemplateSpecification = v.InferOutput<typeof LaunchTemplateSpecificationSchema>

export const XmlStringMaxLen32Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type XmlStringMaxLen32 = v.InferOutput<typeof XmlStringMaxLen32Schema>

export const NullablePositiveIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type NullablePositiveInteger = v.InferOutput<typeof NullablePositiveIntegerSchema>

export const VCpuCountRequestSchema = v.pipe(
  v.object({
    Min: v.intersect([
      NullablePositiveIntegerSchema,
      v.pipe(v.any(), v.description('The minimum number of vCPUs.')),
    ]),
    Max: v.optional(
      v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of vCPUs.')),
      ]),
    ),
  }),
  v.description(
    'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type VCpuCountRequest = v.InferOutput<typeof VCpuCountRequestSchema>

export const MemoryMiBRequestSchema = v.pipe(
  v.object({
    Min: v.intersect([
      NullablePositiveIntegerSchema,
      v.pipe(v.any(), v.description('The memory minimum in MiB.')),
    ]),
    Max: v.optional(
      v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The memory maximum in MiB.')),
      ]),
    ),
  }),
  v.description(
    'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type MemoryMiBRequest = v.InferOutput<typeof MemoryMiBRequestSchema>

export const CpuManufacturerSchema = v.picklist(['intel', 'amd', 'amazon-web-services'])

export type CpuManufacturer = v.InferOutput<typeof CpuManufacturerSchema>

export const CpuManufacturersSchema = v.array(CpuManufacturerSchema)

export type CpuManufacturers = v.InferOutput<typeof CpuManufacturersSchema>

export const NullablePositiveDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type NullablePositiveDouble = v.InferOutput<typeof NullablePositiveDoubleSchema>

export const MemoryGiBPerVCpuRequestSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        NullablePositiveDoubleSchema,
        v.pipe(v.any(), v.description('The memory minimum in GiB.')),
      ]),
      Max: v.intersect([
        NullablePositiveDoubleSchema,
        v.pipe(v.any(), v.description('The memory maximum in GiB.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type MemoryGiBPerVCpuRequest = v.InferOutput<typeof MemoryGiBPerVCpuRequestSchema>

export const ExcludedInstanceSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\.\*\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(30),
)

export type ExcludedInstance = v.InferOutput<typeof ExcludedInstanceSchema>

export const ExcludedInstanceTypesSchema = v.pipe(v.array(ExcludedInstanceSchema), v.maxLength(400))

export type ExcludedInstanceTypes = v.InferOutput<typeof ExcludedInstanceTypesSchema>

export const InstanceGenerationSchema = v.picklist(['current', 'previous'])

export type InstanceGeneration = v.InferOutput<typeof InstanceGenerationSchema>

export const InstanceGenerationsSchema = v.array(InstanceGenerationSchema)

export type InstanceGenerations = v.InferOutput<typeof InstanceGenerationsSchema>

export const BareMetalSchema = v.picklist(['included', 'excluded', 'required'])

export type BareMetal = v.InferOutput<typeof BareMetalSchema>

export const BurstablePerformanceSchema = v.picklist(['included', 'excluded', 'required'])

export type BurstablePerformance = v.InferOutput<typeof BurstablePerformanceSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const NetworkInterfaceCountRequestSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The minimum number of network interfaces.')),
      ]),
      Max: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of network interfaces.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type NetworkInterfaceCountRequest = v.InferOutput<typeof NetworkInterfaceCountRequestSchema>

export const LocalStorageSchema = v.picklist(['included', 'excluded', 'required'])

export type LocalStorage = v.InferOutput<typeof LocalStorageSchema>

export const LocalStorageTypeSchema = v.picklist(['hdd', 'ssd'])

export type LocalStorageType = v.InferOutput<typeof LocalStorageTypeSchema>

export const LocalStorageTypesSchema = v.array(LocalStorageTypeSchema)

export type LocalStorageTypes = v.InferOutput<typeof LocalStorageTypesSchema>

export const TotalLocalStorageGBRequestSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        NullablePositiveDoubleSchema,
        v.pipe(v.any(), v.description('The storage minimum in GB.')),
      ]),
      Max: v.intersect([
        NullablePositiveDoubleSchema,
        v.pipe(v.any(), v.description('The storage maximum in GB.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type TotalLocalStorageGBRequest = v.InferOutput<typeof TotalLocalStorageGBRequestSchema>

export const BaselineEbsBandwidthMbpsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The minimum value in Mbps.')),
      ]),
      Max: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The maximum value in Mbps.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type BaselineEbsBandwidthMbpsRequest = v.InferOutput<
  typeof BaselineEbsBandwidthMbpsRequestSchema
>

export const AcceleratorTypeSchema = v.picklist(['gpu', 'fpga', 'inference'])

export type AcceleratorType = v.InferOutput<typeof AcceleratorTypeSchema>

export const AcceleratorTypesSchema = v.array(AcceleratorTypeSchema)

export type AcceleratorTypes = v.InferOutput<typeof AcceleratorTypesSchema>

export const AcceleratorCountRequestSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The minimum value.')),
      ]),
      Max: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The maximum value.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type AcceleratorCountRequest = v.InferOutput<typeof AcceleratorCountRequestSchema>

export const AcceleratorManufacturerSchema = v.picklist([
  'nvidia',
  'amd',
  'amazon-web-services',
  'xilinx',
])

export type AcceleratorManufacturer = v.InferOutput<typeof AcceleratorManufacturerSchema>

export const AcceleratorManufacturersSchema = v.array(AcceleratorManufacturerSchema)

export type AcceleratorManufacturers = v.InferOutput<typeof AcceleratorManufacturersSchema>

export const AcceleratorNameSchema = v.picklist([
  'a100',
  'v100',
  'k80',
  't4',
  'm60',
  'radeon-pro-v520',
  'vu9p',
])

export type AcceleratorName = v.InferOutput<typeof AcceleratorNameSchema>

export const AcceleratorNamesSchema = v.array(AcceleratorNameSchema)

export type AcceleratorNames = v.InferOutput<typeof AcceleratorNamesSchema>

export const AcceleratorTotalMemoryMiBRequestSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The memory minimum in MiB.')),
      ]),
      Max: v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(v.any(), v.description('The memory maximum in MiB.')),
      ]),
    }),
  ),
  v.description(
    'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  ),
)

export type AcceleratorTotalMemoryMiBRequest = v.InferOutput<
  typeof AcceleratorTotalMemoryMiBRequestSchema
>

export const NetworkBandwidthGbpsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        NullablePositiveDoubleSchema,
        v.pipe(
          v.any(),
          v.description('The minimum amount of network bandwidth, in gigabits per second (Gbps).'),
        ),
      ]),
      Max: v.intersect([
        NullablePositiveDoubleSchema,
        v.pipe(
          v.any(),
          v.description('The maximum amount of network bandwidth, in gigabits per second (Gbps).'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
  ),
)

export type NetworkBandwidthGbpsRequest = v.InferOutput<typeof NetworkBandwidthGbpsRequestSchema>

export const AllowedInstanceTypeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\.\*\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(30),
)

export type AllowedInstanceType = v.InferOutput<typeof AllowedInstanceTypeSchema>

export const AllowedInstanceTypesSchema = v.pipe(
  v.array(AllowedInstanceTypeSchema),
  v.maxLength(400),
)

export type AllowedInstanceTypes = v.InferOutput<typeof AllowedInstanceTypesSchema>

export const InstanceRequirementsSchema = v.pipe(
  v.object({
    VCpuCount: v.intersect([
      VCpuCountRequestSchema,
      v.pipe(
        v.any(),
        v.description('The minimum and maximum number of vCPUs for an instance type.'),
      ),
    ]),
    MemoryMiB: v.intersect([
      MemoryMiBRequestSchema,
      v.pipe(
        v.any(),
        v.description('The minimum and maximum instance memory size for an instance type, in MiB.'),
      ),
    ]),
    CpuManufacturers: v.optional(
      v.intersect([
        CpuManufacturersSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
          ),
        ),
      ]),
    ),
    MemoryGiBPerVCpu: v.optional(
      v.intersect([
        MemoryGiBPerVCpuRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
          ),
        ),
      ]),
    ),
    ExcludedInstanceTypes: v.optional(
      v.intersect([
        ExcludedInstanceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
          ),
        ),
      ]),
    ),
    InstanceGenerations: v.optional(
      v.intersect([
        InstanceGenerationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
          ),
        ),
      ]),
    ),
    SpotMaxPricePercentageOverLowestPrice: v.optional(
      v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
          ),
        ),
      ]),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: v.optional(
      v.intersect([
        NullablePositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
          ),
        ),
      ]),
    ),
    BareMetal: v.optional(
      v.intersect([
        BareMetalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
          ),
        ),
      ]),
    ),
    BurstablePerformance: v.optional(
      v.intersect([
        BurstablePerformanceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
          ),
        ),
      ]),
    ),
    RequireHibernateSupport: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    NetworkInterfaceCount: v.optional(
      v.intersect([
        NetworkInterfaceCountRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
          ),
        ),
      ]),
    ),
    LocalStorage: v.optional(
      v.intersect([
        LocalStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
          ),
        ),
      ]),
    ),
    LocalStorageTypes: v.optional(
      v.intersect([
        LocalStorageTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
          ),
        ),
      ]),
    ),
    TotalLocalStorageGB: v.optional(
      v.intersect([
        TotalLocalStorageGBRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
          ),
        ),
      ]),
    ),
    BaselineEbsBandwidthMbps: v.optional(
      v.intersect([
        BaselineEbsBandwidthMbpsRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
          ),
        ),
      ]),
    ),
    AcceleratorTypes: v.optional(
      v.intersect([
        AcceleratorTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
          ),
        ),
      ]),
    ),
    AcceleratorCount: v.optional(
      v.intersect([
        AcceleratorCountRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
          ),
        ),
      ]),
    ),
    AcceleratorManufacturers: v.optional(
      v.intersect([
        AcceleratorManufacturersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
          ),
        ),
      ]),
    ),
    AcceleratorNames: v.optional(
      v.intersect([
        AcceleratorNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
          ),
        ),
      ]),
    ),
    AcceleratorTotalMemoryMiB: v.optional(
      v.intersect([
        AcceleratorTotalMemoryMiBRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
          ),
        ),
      ]),
    ),
    NetworkBandwidthGbps: v.optional(
      v.intersect([
        NetworkBandwidthGbpsRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
          ),
        ),
      ]),
    ),
    AllowedInstanceTypes: v.optional(
      v.intersect([
        AllowedInstanceTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
  ),
)

export type InstanceRequirements = v.InferOutput<typeof InstanceRequirementsSchema>

export const LaunchTemplateOverridesSchema = v.pipe(
  v.partial(
    v.object({
      InstanceType: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
          ),
        ),
      ]),
      WeightedCapacity: v.intersect([
        XmlStringMaxLen32Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
          ),
        ),
      ]),
      LaunchTemplateSpecification: v.intersect([
        LaunchTemplateSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
          ),
        ),
      ]),
      InstanceRequirements: v.intersect([
        InstanceRequirementsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
  ),
)

export type LaunchTemplateOverrides = v.InferOutput<typeof LaunchTemplateOverridesSchema>

export const OverridesSchema = v.array(LaunchTemplateOverridesSchema)

export type Overrides = v.InferOutput<typeof OverridesSchema>

export const LaunchTemplateSchema = v.pipe(
  v.partial(
    v.object({
      LaunchTemplateSpecification: v.intersect([
        LaunchTemplateSpecificationSchema,
        v.pipe(v.any(), v.description('The launch template.')),
      ]),
      Overrides: v.intersect([
        OverridesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Any properties that you specify override the same properties in the launch template.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
  ),
)

export type LaunchTemplate = v.InferOutput<typeof LaunchTemplateSchema>

export const OnDemandBaseCapacitySchema = v.pipe(v.number(), v.integer())

export type OnDemandBaseCapacity = v.InferOutput<typeof OnDemandBaseCapacitySchema>

export const OnDemandPercentageAboveBaseCapacitySchema = v.pipe(v.number(), v.integer())

export type OnDemandPercentageAboveBaseCapacity = v.InferOutput<
  typeof OnDemandPercentageAboveBaseCapacitySchema
>

export const SpotInstancePoolsSchema = v.pipe(v.number(), v.integer())

export type SpotInstancePools = v.InferOutput<typeof SpotInstancePoolsSchema>

export const MixedInstanceSpotPriceSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type MixedInstanceSpotPrice = v.InferOutput<typeof MixedInstanceSpotPriceSchema>

export const InstancesDistributionSchema = v.pipe(
  v.partial(
    v.object({
      OnDemandAllocationStrategy: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
          ),
        ),
      ]),
      OnDemandBaseCapacity: v.intersect([
        OnDemandBaseCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
          ),
        ),
      ]),
      OnDemandPercentageAboveBaseCapacity: v.intersect([
        OnDemandPercentageAboveBaseCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
          ),
        ),
      ]),
      SpotAllocationStrategy: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
          ),
        ),
      ]),
      SpotInstancePools: v.intersect([
        SpotInstancePoolsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
          ),
        ),
      ]),
      SpotMaxPrice: v.intersect([
        MixedInstanceSpotPriceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
  ),
)

export type InstancesDistribution = v.InferOutput<typeof InstancesDistributionSchema>

export const XmlStringMaxLen1600Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type XmlStringMaxLen1600 = v.InferOutput<typeof XmlStringMaxLen1600Schema>

export const AsciiStringMaxLen255Schema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9\-_\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AsciiStringMaxLen255 = v.InferOutput<typeof AsciiStringMaxLen255Schema>

export const LifecycleTransitionSchema = v.string()

export type LifecycleTransition = v.InferOutput<typeof LifecycleTransitionSchema>

export const XmlStringMaxLen1023Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1023),
)

export type XmlStringMaxLen1023 = v.InferOutput<typeof XmlStringMaxLen1023Schema>

export const HeartbeatTimeoutSchema = v.pipe(v.number(), v.integer())

export type HeartbeatTimeout = v.InferOutput<typeof HeartbeatTimeoutSchema>

export const LifecycleActionResultSchema = v.string()

export type LifecycleActionResult = v.InferOutput<typeof LifecycleActionResultSchema>

export const NotificationTargetResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type NotificationTargetResourceName = v.InferOutput<
  typeof NotificationTargetResourceNameSchema
>

export const LifecycleHookSpecificationSchema = v.pipe(
  v.object({
    LifecycleHookName: v.intersect([
      AsciiStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the lifecycle hook.')),
    ]),
    LifecycleTransition: v.intersect([
      LifecycleTransitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    NotificationMetadata: v.optional(
      v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
          ),
        ),
      ]),
    ),
    HeartbeatTimeout: v.optional(
      v.intersect([
        HeartbeatTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
          ),
        ),
      ]),
    ),
    DefaultResult: v.optional(
      v.intersect([
        LifecycleActionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
          ),
        ),
      ]),
    ),
    NotificationTargetARN: v.optional(
      v.intersect([
        NotificationTargetResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
          ),
        ),
      ]),
    ),
    RoleARN: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type LifecycleHookSpecification = v.InferOutput<typeof LifecycleHookSpecificationSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const PropagateAtLaunchSchema = v.boolean()

export type PropagateAtLaunch = v.InferOutput<typeof PropagateAtLaunchSchema>

export const TagSchema = v.pipe(
  v.object({
    ResourceId: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
      ]),
    ),
    ResourceType: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
          ),
        ),
      ]),
    ),
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
    Value: v.optional(
      v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
    ),
    PropagateAtLaunch: v.optional(
      v.intersect([
        PropagateAtLaunchSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the tag is added to new instances as they are launched in the group.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes a tag for an Auto Scaling group.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const BlockDeviceEbsVolumeSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(16384),
)

export type BlockDeviceEbsVolumeSize = v.InferOutput<typeof BlockDeviceEbsVolumeSizeSchema>

export const BlockDeviceEbsVolumeTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type BlockDeviceEbsVolumeType = v.InferOutput<typeof BlockDeviceEbsVolumeTypeSchema>

export const BlockDeviceEbsDeleteOnTerminationSchema = v.boolean()

export type BlockDeviceEbsDeleteOnTermination = v.InferOutput<
  typeof BlockDeviceEbsDeleteOnTerminationSchema
>

export const BlockDeviceEbsIopsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(100),
  v.maxValue(20000),
)

export type BlockDeviceEbsIops = v.InferOutput<typeof BlockDeviceEbsIopsSchema>

export const BlockDeviceEbsEncryptedSchema = v.boolean()

export type BlockDeviceEbsEncrypted = v.InferOutput<typeof BlockDeviceEbsEncryptedSchema>

export const BlockDeviceEbsThroughputSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(125),
  v.maxValue(1000),
)

export type BlockDeviceEbsThroughput = v.InferOutput<typeof BlockDeviceEbsThroughputSchema>

export const EbsSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotId: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The snapshot ID of the volume to use.</p> <p>You must specify either a <code>VolumeSize</code> or a <code>SnapshotId</code>.</p>',
          ),
        ),
      ]),
      VolumeSize: v.intersect([
        BlockDeviceEbsVolumeSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type: </p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul> <p>You must specify either a <code>SnapshotId</code> or a <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
          ),
        ),
      ]),
      VolumeType: v.intersect([
        BlockDeviceEbsVolumeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Valid values: <code>standard</code> | <code>io1</code> | <code>gp2</code> | <code>st1</code> | <code>sc1</code> | <code>gp3</code> </p>',
          ),
        ),
      ]),
      DeleteOnTermination: v.intersect([
        BlockDeviceEbsDeleteOnTerminationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling, the default value is <code>true</code>.',
          ),
        ),
      ]),
      Iops: v.intersect([
        BlockDeviceEbsIopsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For <code>gp3</code> and <code>io1</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting. </p> <p>The following are the supported values for each volume type: </p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. </p> <p> <code>Iops</code> is supported when the volume type is <code>gp3</code> or <code>io1</code> and required only when the volume type is <code>io1</code>. (Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.) </p>',
          ),
        ),
      ]),
      Encrypted: v.intersect([
        BlockDeviceEbsEncryptedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>. If your AMI uses encrypted volumes, you can also only launch it on supported instance types.</p> <note> <p>If you are creating a volume from a snapshot, you cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS key ID when using a launch configuration.</p> <p>If you enable encryption by default, the EBS volumes that you create are always encrypted, either using the Amazon Web Services managed KMS key or a customer-managed KMS key, regardless of whether the snapshot was encrypted. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-data-protection.html#encryption">Use Amazon Web Services KMS keys to encrypt Amazon EBS volumes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      Throughput: v.intersect([
        BlockDeviceEbsThroughputSchema,
        v.pipe(
          v.any(),
          v.description('The throughput (MiBps) to provision for a <code>gp3</code> volume.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
  ),
)

export type Ebs = v.InferOutput<typeof EbsSchema>

export const NoDeviceSchema = v.boolean()

export type NoDevice = v.InferOutput<typeof NoDeviceSchema>

export const BlockDeviceMappingSchema = v.pipe(
  v.object({
    VirtualName: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the instance store volume (virtual device) to attach to an instance at launch. The name must be in the form ephemeral<i>X</i> where <i>X</i> is a number starting from zero (0), for example, <code>ephemeral0</code>.',
          ),
        ),
      ]),
    ),
    DeviceName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The device name assigned to the volume (for example, <code>/dev/sdh</code> or <code>xvdh</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device naming on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>To define a block device mapping, set the device name and exactly one of the following properties: <code>Ebs</code>, <code>NoDevice</code>, or <code>VirtualName</code>.</p> </note>',
        ),
      ),
    ]),
    Ebs: v.optional(
      v.intersect([
        EbsSchema,
        v.pipe(
          v.any(),
          v.description('Information to attach an EBS volume to an instance at launch.'),
        ),
      ]),
    ),
    NoDevice: v.optional(
      v.intersect([
        NoDeviceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Setting this value to <code>true</code> prevents a volume that is included in the block device mapping of the AMI from being mapped to the specified device name at launch.</p> <p>If <code>NoDevice</code> is <code>true</code> for the root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling launches replacement instances.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes a block device mapping.'),
)

export type BlockDeviceMapping = v.InferOutput<typeof BlockDeviceMappingSchema>

export const MonitoringEnabledSchema = v.boolean()

export type MonitoringEnabled = v.InferOutput<typeof MonitoringEnabledSchema>

export const InstanceMetadataHttpTokensStateSchema = v.picklist(['optional', 'required'])

export type InstanceMetadataHttpTokensState = v.InferOutput<
  typeof InstanceMetadataHttpTokensStateSchema
>

export const InstanceMetadataHttpPutResponseHopLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(64),
)

export type InstanceMetadataHttpPutResponseHopLimit = v.InferOutput<
  typeof InstanceMetadataHttpPutResponseHopLimitSchema
>

export const InstanceMetadataEndpointStateSchema = v.picklist(['disabled', 'enabled'])

export type InstanceMetadataEndpointState = v.InferOutput<
  typeof InstanceMetadataEndpointStateSchema
>

export const ResourceInUseFaultSchema = v.any()

export type ResourceInUseFault = v.InferOutput<typeof ResourceInUseFaultSchema>

export const ScalingActivityInProgressFaultSchema = v.any()

export type ScalingActivityInProgressFault = v.InferOutput<
  typeof ScalingActivityInProgressFaultSchema
>

export const DeleteLifecycleHookAnswerSchema = v.partial(v.object({}))

export type DeleteLifecycleHookAnswer = v.InferOutput<typeof DeleteLifecycleHookAnswerSchema>

export const DeleteWarmPoolAnswerSchema = v.partial(v.object({}))

export type DeleteWarmPoolAnswer = v.InferOutput<typeof DeleteWarmPoolAnswerSchema>

export const MaxNumberOfAutoScalingGroupsSchema = v.pipe(v.number(), v.integer())

export type MaxNumberOfAutoScalingGroups = v.InferOutput<typeof MaxNumberOfAutoScalingGroupsSchema>

export const MaxNumberOfLaunchConfigurationsSchema = v.pipe(v.number(), v.integer())

export type MaxNumberOfLaunchConfigurations = v.InferOutput<
  typeof MaxNumberOfLaunchConfigurationsSchema
>

export const NumberOfAutoScalingGroupsSchema = v.pipe(v.number(), v.integer())

export type NumberOfAutoScalingGroups = v.InferOutput<typeof NumberOfAutoScalingGroupsSchema>

export const NumberOfLaunchConfigurationsSchema = v.pipe(v.number(), v.integer())

export type NumberOfLaunchConfigurations = v.InferOutput<typeof NumberOfLaunchConfigurationsSchema>

export const DescribeAccountLimitsAnswerSchema = v.pipe(
  v.partial(
    v.object({
      MaxNumberOfAutoScalingGroups: v.intersect([
        MaxNumberOfAutoScalingGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of groups allowed for your account. The default is 200 groups per Region.',
          ),
        ),
      ]),
      MaxNumberOfLaunchConfigurations: v.intersect([
        MaxNumberOfLaunchConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of launch configurations allowed for your account. The default is 200 launch configurations per Region.',
          ),
        ),
      ]),
      NumberOfAutoScalingGroups: v.intersect([
        NumberOfAutoScalingGroupsSchema,
        v.pipe(v.any(), v.description('The current number of groups for your account.')),
      ]),
      NumberOfLaunchConfigurations: v.intersect([
        NumberOfLaunchConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('The current number of launch configurations for your account.'),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        MaxNumberOfAutoScalingGroups: 20,
        MaxNumberOfLaunchConfigurations: 100,
        NumberOfAutoScalingGroups: 3,
        NumberOfLaunchConfigurations: 5,
      },
    ],
  }),
)

export type DescribeAccountLimitsAnswer = v.InferOutput<typeof DescribeAccountLimitsAnswerSchema>

export const AdjustmentTypeSchema = v.pipe(
  v.partial(
    v.object({
      AdjustmentType: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The policy adjustment type. The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a policy adjustment type.'),
)

export type AdjustmentType = v.InferOutput<typeof AdjustmentTypeSchema>

export const AdjustmentTypesSchema = v.array(AdjustmentTypeSchema)

export type AdjustmentTypes = v.InferOutput<typeof AdjustmentTypesSchema>

export const DescribeAdjustmentTypesAnswerSchema = v.pipe(
  v.partial(
    v.object({
      AdjustmentTypes: v.intersect([
        AdjustmentTypesSchema,
        v.pipe(v.any(), v.description('The policy adjustment types.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        AdjustmentTypes: [
          { AdjustmentType: 'ChangeInCapacity' },
          { AdjustmentType: 'ExactCapcity' },
          { AdjustmentType: 'PercentChangeInCapacity' },
        ],
      },
    ],
  }),
)

export type DescribeAdjustmentTypesAnswer = v.InferOutput<
  typeof DescribeAdjustmentTypesAnswerSchema
>

export const ResourceNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const MixedInstancesPolicySchema = v.pipe(
  v.partial(
    v.object({
      LaunchTemplate: v.intersect([
        LaunchTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
          ),
        ),
      ]),
      InstancesDistribution: v.intersect([
        InstancesDistributionSchema,
        v.pipe(v.any(), v.description('The instances distribution.')),
      ]),
    }),
  ),
  v.description(
    '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type MixedInstancesPolicy = v.InferOutput<typeof MixedInstancesPolicySchema>

export const AutoScalingGroupPredictedCapacitySchema = v.pipe(v.number(), v.integer())

export type AutoScalingGroupPredictedCapacity = v.InferOutput<
  typeof AutoScalingGroupPredictedCapacitySchema
>

export const CooldownSchema = v.pipe(v.number(), v.integer())

export type Cooldown = v.InferOutput<typeof CooldownSchema>

export const AvailabilityZonesSchema = v.array(XmlStringMaxLen255Schema)

export type AvailabilityZones = v.InferOutput<typeof AvailabilityZonesSchema>

export const LoadBalancerNamesSchema = v.array(XmlStringMaxLen255Schema)

export type LoadBalancerNames = v.InferOutput<typeof LoadBalancerNamesSchema>

export const TargetGroupARNsSchema = v.array(XmlStringMaxLen511Schema)

export type TargetGroupARNs = v.InferOutput<typeof TargetGroupARNsSchema>

export const HealthCheckGracePeriodSchema = v.pipe(v.number(), v.integer())

export type HealthCheckGracePeriod = v.InferOutput<typeof HealthCheckGracePeriodSchema>

export const LifecycleStateSchema = v.picklist([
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

export type LifecycleState = v.InferOutput<typeof LifecycleStateSchema>

export const InstanceProtectedSchema = v.boolean()

export type InstanceProtected = v.InferOutput<typeof InstanceProtectedSchema>

export const InstanceSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      XmlStringMaxLen19Schema,
      v.pipe(v.any(), v.description('The ID of the instance.')),
    ]),
    InstanceType: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The instance type of the EC2 instance.')),
      ]),
    ),
    AvailabilityZone: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The Availability Zone in which the instance is running.')),
    ]),
    LifecycleState: v.intersect([
      LifecycleStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the current lifecycle state. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. ',
        ),
      ),
    ]),
    HealthStatus: v.intersect([
      XmlStringMaxLen32Schema,
      v.pipe(
        v.any(),
        v.description(
          'The last reported health status of the instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and that Amazon EC2 Auto Scaling should terminate and replace it.',
        ),
      ),
    ]),
    LaunchConfigurationName: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The launch configuration associated with the instance.')),
      ]),
    ),
    LaunchTemplate: v.optional(
      v.intersect([
        LaunchTemplateSpecificationSchema,
        v.pipe(v.any(), v.description('The launch template for the instance.')),
      ]),
    ),
    ProtectedFromScaleIn: v.intersect([
      InstanceProtectedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
        ),
      ),
    ]),
    WeightedCapacity: v.optional(
      v.intersect([
        XmlStringMaxLen32Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an EC2 instance.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstancesSchema = v.array(InstanceSchema)

export type Instances = v.InferOutput<typeof InstancesSchema>

export const SuspendedProcessSchema = v.pipe(
  v.partial(
    v.object({
      ProcessName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the suspended process.')),
      ]),
      SuspensionReason: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The reason that the process was suspended.')),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an auto scaling process that has been suspended.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type SuspendedProcess = v.InferOutput<typeof SuspendedProcessSchema>

export const SuspendedProcessesSchema = v.array(SuspendedProcessSchema)

export type SuspendedProcesses = v.InferOutput<typeof SuspendedProcessesSchema>

export const XmlStringMaxLen2047Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2047),
)

export type XmlStringMaxLen2047 = v.InferOutput<typeof XmlStringMaxLen2047Schema>

export const EnabledMetricSchema = v.pipe(
  v.partial(
    v.object({
      Metric: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
      Granularity: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The granularity of the metric. The only valid value is <code>1Minute</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an enabled Auto Scaling group metric.'),
)

export type EnabledMetric = v.InferOutput<typeof EnabledMetricSchema>

export const EnabledMetricsSchema = v.array(EnabledMetricSchema)

export type EnabledMetrics = v.InferOutput<typeof EnabledMetricsSchema>

export const TagDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
      ResourceType: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
          ),
        ),
      ]),
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
      PropagateAtLaunch: v.intersect([
        PropagateAtLaunchSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the tag is added to new instances as they are launched in the group.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a tag for an Auto Scaling group.'),
)

export type TagDescription = v.InferOutput<typeof TagDescriptionSchema>

export const TagDescriptionListSchema = v.array(TagDescriptionSchema)

export type TagDescriptionList = v.InferOutput<typeof TagDescriptionListSchema>

export const TerminationPoliciesSchema = v.array(XmlStringMaxLen1600Schema)

export type TerminationPolicies = v.InferOutput<typeof TerminationPoliciesSchema>

export const MaxInstanceLifetimeSchema = v.pipe(v.number(), v.integer())

export type MaxInstanceLifetime = v.InferOutput<typeof MaxInstanceLifetimeSchema>

export const CapacityRebalanceEnabledSchema = v.boolean()

export type CapacityRebalanceEnabled = v.InferOutput<typeof CapacityRebalanceEnabledSchema>

export const MaxGroupPreparedCapacitySchema = v.pipe(v.number(), v.integer(), v.minValue(-1))

export type MaxGroupPreparedCapacity = v.InferOutput<typeof MaxGroupPreparedCapacitySchema>

export const WarmPoolMinSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type WarmPoolMinSize = v.InferOutput<typeof WarmPoolMinSizeSchema>

export const WarmPoolStateSchema = v.picklist(['Stopped', 'Running', 'Hibernated'])

export type WarmPoolState = v.InferOutput<typeof WarmPoolStateSchema>

export const WarmPoolStatusSchema = v.literal('PendingDelete')

export type WarmPoolStatus = v.InferOutput<typeof WarmPoolStatusSchema>

export const ReuseOnScaleInSchema = v.boolean()

export type ReuseOnScaleIn = v.InferOutput<typeof ReuseOnScaleInSchema>

export const InstanceReusePolicySchema = v.pipe(
  v.partial(
    v.object({
      ReuseOnScaleIn: v.intersect([
        ReuseOnScaleInSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type InstanceReusePolicy = v.InferOutput<typeof InstanceReusePolicySchema>

export const WarmPoolConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      MaxGroupPreparedCapacity: v.intersect([
        MaxGroupPreparedCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group.',
          ),
        ),
      ]),
      MinSize: v.intersect([
        WarmPoolMinSizeSchema,
        v.pipe(
          v.any(),
          v.description('The minimum number of instances to maintain in the warm pool.'),
        ),
      ]),
      PoolState: v.intersect([
        WarmPoolStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance state to transition to after the lifecycle actions are complete.',
          ),
        ),
      ]),
      Status: v.intersect([
        WarmPoolStatusSchema,
        v.pipe(v.any(), v.description('The status of a warm pool that is marked for deletion.')),
      ]),
      InstanceReusePolicy: v.intersect([
        InstanceReusePolicySchema,
        v.pipe(v.any(), v.description('The instance reuse policy.')),
      ]),
    }),
  ),
  v.description('Describes a warm pool configuration. '),
)

export type WarmPoolConfiguration = v.InferOutput<typeof WarmPoolConfigurationSchema>

export const WarmPoolSizeSchema = v.pipe(v.number(), v.integer())

export type WarmPoolSize = v.InferOutput<typeof WarmPoolSizeSchema>

export const ContextSchema = v.string()

export type Context = v.InferOutput<typeof ContextSchema>

export const DefaultInstanceWarmupSchema = v.pipe(v.number(), v.integer())

export type DefaultInstanceWarmup = v.InferOutput<typeof DefaultInstanceWarmupSchema>

export const TrafficSourcesSchema = v.array(TrafficSourceIdentifierSchema)

export type TrafficSources = v.InferOutput<typeof TrafficSourcesSchema>

export const AutoScalingGroupSchema = v.pipe(
  v.object({
    AutoScalingGroupName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
    AutoScalingGroupARN: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Auto Scaling group.')),
      ]),
    ),
    LaunchConfigurationName: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the associated launch configuration.')),
      ]),
    ),
    LaunchTemplate: v.optional(
      v.intersect([
        LaunchTemplateSpecificationSchema,
        v.pipe(v.any(), v.description('The launch template for the group.')),
      ]),
    ),
    MixedInstancesPolicy: v.optional(
      v.intersect([
        MixedInstancesPolicySchema,
        v.pipe(v.any(), v.description('The mixed instances policy for the group.')),
      ]),
    ),
    MinSize: v.intersect([
      AutoScalingGroupMinSizeSchema,
      v.pipe(v.any(), v.description('The minimum size of the group.')),
    ]),
    MaxSize: v.intersect([
      AutoScalingGroupMaxSizeSchema,
      v.pipe(v.any(), v.description('The maximum size of the group.')),
    ]),
    DesiredCapacity: v.intersect([
      AutoScalingGroupDesiredCapacitySchema,
      v.pipe(v.any(), v.description('The desired size of the group.')),
    ]),
    PredictedCapacity: v.optional(
      v.intersect([
        AutoScalingGroupPredictedCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The predicted capacity of the group when it has a predictive scaling policy.',
          ),
        ),
      ]),
    ),
    DefaultCooldown: v.intersect([
      CooldownSchema,
      v.pipe(v.any(), v.description('The duration of the default cooldown period, in seconds.')),
    ]),
    AvailabilityZones: v.intersect([
      AvailabilityZonesSchema,
      v.pipe(v.any(), v.description('One or more Availability Zones for the group.')),
    ]),
    LoadBalancerNames: v.optional(
      v.intersect([
        LoadBalancerNamesSchema,
        v.pipe(v.any(), v.description('One or more load balancers associated with the group.')),
      ]),
    ),
    TargetGroupARNs: v.optional(
      v.intersect([
        TargetGroupARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARN) of the target groups for your load balancer.',
          ),
        ),
      ]),
    ),
    HealthCheckType: v.intersect([
      XmlStringMaxLen32Schema,
      v.pipe(
        v.any(),
        v.description('A comma-separated value string of one or more health check types.'),
      ),
    ]),
    HealthCheckGracePeriod: v.optional(
      v.intersect([
        HealthCheckGracePeriodSchema,
        v.pipe(
          v.any(),
          v.description('The duration of the health check grace period, in seconds.'),
        ),
      ]),
    ),
    Instances: v.optional(
      v.intersect([
        InstancesSchema,
        v.pipe(v.any(), v.description('The EC2 instances associated with the group.')),
      ]),
    ),
    CreatedTime: v.intersect([
      TimestampTypeSchema,
      v.pipe(v.any(), v.description('The date and time the group was created.')),
    ]),
    SuspendedProcesses: v.optional(
      v.intersect([
        SuspendedProcessesSchema,
        v.pipe(v.any(), v.description('The suspended processes associated with the group.')),
      ]),
    ),
    PlacementGroup: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the placement group into which to launch your instances, if any.',
          ),
        ),
      ]),
    ),
    VPCZoneIdentifier: v.optional(
      v.intersect([
        XmlStringMaxLen2047Schema,
        v.pipe(
          v.any(),
          v.description('One or more subnet IDs, if applicable, separated by commas.'),
        ),
      ]),
    ),
    EnabledMetrics: v.optional(
      v.intersect([
        EnabledMetricsSchema,
        v.pipe(v.any(), v.description('The metrics enabled for the group.')),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of the group when the <a>DeleteAutoScalingGroup</a> operation is in progress.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagDescriptionListSchema,
        v.pipe(v.any(), v.description('The tags for the group.')),
      ]),
    ),
    TerminationPolicies: v.optional(
      v.intersect([
        TerminationPoliciesSchema,
        v.pipe(v.any(), v.description('The termination policies for the group.')),
      ]),
    ),
    NewInstancesProtectedFromScaleIn: v.optional(
      v.intersect([
        InstanceProtectedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in.',
          ),
        ),
      ]),
    ),
    ServiceLinkedRoleARN: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf.',
          ),
        ),
      ]),
    ),
    MaxInstanceLifetime: v.optional(
      v.intersect([
        MaxInstanceLifetimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum amount of time, in seconds, that an instance can be in service.</p> <p>Valid Range: Minimum value of 0.</p>',
          ),
        ),
      ]),
    ),
    CapacityRebalance: v.optional(
      v.intersect([
        CapacityRebalanceEnabledSchema,
        v.pipe(v.any(), v.description('Indicates whether Capacity Rebalancing is enabled.')),
      ]),
    ),
    WarmPoolConfiguration: v.optional(
      v.intersect([
        WarmPoolConfigurationSchema,
        v.pipe(v.any(), v.description('The warm pool for the group.')),
      ]),
    ),
    WarmPoolSize: v.optional(
      v.intersect([
        WarmPoolSizeSchema,
        v.pipe(v.any(), v.description('The current size of the warm pool.')),
      ]),
    ),
    Context: v.optional(v.intersect([ContextSchema, v.pipe(v.any(), v.description('Reserved.'))])),
    DesiredCapacityType: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only.',
          ),
        ),
      ]),
    ),
    DefaultInstanceWarmup: v.optional(
      v.intersect([
        DefaultInstanceWarmupSchema,
        v.pipe(v.any(), v.description('The duration of the default instance warmup, in seconds.')),
      ]),
    ),
    TrafficSources: v.optional(
      v.intersect([
        TrafficSourcesSchema,
        v.pipe(
          v.any(),
          v.description('The traffic sources associated with this Auto Scaling group.'),
        ),
      ]),
    ),
  }),
  v.description('Describes an Auto Scaling group.'),
)

export type AutoScalingGroup = v.InferOutput<typeof AutoScalingGroupSchema>

export const AutoScalingGroupsSchema = v.array(AutoScalingGroupSchema)

export type AutoScalingGroups = v.InferOutput<typeof AutoScalingGroupsSchema>

export const AutoScalingGroupsTypeSchema = v.pipe(
  v.object({
    AutoScalingGroups: v.intersect([
      AutoScalingGroupsSchema,
      v.pipe(v.any(), v.description('The groups.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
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
  }),
)

export type AutoScalingGroupsType = v.InferOutput<typeof AutoScalingGroupsTypeSchema>

export const ValuesSchema = v.array(XmlStringSchema)

export type Values = v.InferOutput<typeof ValuesSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
          ),
        ),
      ]),
      Values: v.intersect([
        ValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const InvalidNextTokenSchema = v.any()

export type InvalidNextToken = v.InferOutput<typeof InvalidNextTokenSchema>

export const AutoScalingInstanceDetailsSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([
      XmlStringMaxLen19Schema,
      v.pipe(v.any(), v.description('The ID of the instance.')),
    ]),
    InstanceType: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The instance type of the EC2 instance.')),
      ]),
    ),
    AutoScalingGroupName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group for the instance.')),
    ]),
    AvailabilityZone: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The Availability Zone for the instance.')),
    ]),
    LifecycleState: v.intersect([
      XmlStringMaxLen32Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The lifecycle state for the instance. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>Valid values: <code>Pending</code> | <code>Pending:Wait</code> | <code>Pending:Proceed</code> | <code>Quarantined</code> | <code>InService</code> | <code>Terminating</code> | <code>Terminating:Wait</code> | <code>Terminating:Proceed</code> | <code>Terminated</code> | <code>Detaching</code> | <code>Detached</code> | <code>EnteringStandby</code> | <code>Standby</code> | <code>Warmed:Pending</code> | <code>Warmed:Pending:Wait</code> | <code>Warmed:Pending:Proceed</code> | <code>Warmed:Terminating</code> | <code>Warmed:Terminating:Wait</code> | <code>Warmed:Terminating:Proceed</code> | <code>Warmed:Terminated</code> | <code>Warmed:Stopped</code> | <code>Warmed:Running</code> </p>',
        ),
      ),
    ]),
    HealthStatus: v.intersect([
      XmlStringMaxLen32Schema,
      v.pipe(
        v.any(),
        v.description(
          'The last reported health status of this instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and Amazon EC2 Auto Scaling should terminate and replace it.',
        ),
      ),
    ]),
    LaunchConfigurationName: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The launch configuration used to launch the instance. This value is not available if you attached the instance to the Auto Scaling group.',
          ),
        ),
      ]),
    ),
    LaunchTemplate: v.optional(
      v.intersect([
        LaunchTemplateSpecificationSchema,
        v.pipe(v.any(), v.description('The launch template for the instance.')),
      ]),
    ),
    ProtectedFromScaleIn: v.intersect([
      InstanceProtectedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
        ),
      ),
    ]),
    WeightedCapacity: v.optional(
      v.intersect([
        XmlStringMaxLen32Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an EC2 instance associated with an Auto Scaling group.'),
)

export type AutoScalingInstanceDetails = v.InferOutput<typeof AutoScalingInstanceDetailsSchema>

export const AutoScalingInstancesSchema = v.array(AutoScalingInstanceDetailsSchema)

export type AutoScalingInstances = v.InferOutput<typeof AutoScalingInstancesSchema>

export const AutoScalingInstancesTypeSchema = v.pipe(
  v.partial(
    v.object({
      AutoScalingInstances: v.intersect([
        AutoScalingInstancesSchema,
        v.pipe(v.any(), v.description('The instances.')),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type AutoScalingInstancesType = v.InferOutput<typeof AutoScalingInstancesTypeSchema>

export const AutoScalingNotificationTypesSchema = v.array(XmlStringMaxLen255Schema)

export type AutoScalingNotificationTypes = v.InferOutput<typeof AutoScalingNotificationTypesSchema>

export const DescribeAutoScalingNotificationTypesAnswerSchema = v.pipe(
  v.partial(
    v.object({
      AutoScalingNotificationTypes: v.intersect([
        AutoScalingNotificationTypesSchema,
        v.pipe(v.any(), v.description('The notification types.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeAutoScalingNotificationTypesAnswer = v.InferOutput<
  typeof DescribeAutoScalingNotificationTypesAnswerSchema
>

export const InstanceRefreshStatusSchema = v.picklist([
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

export type InstanceRefreshStatus = v.InferOutput<typeof InstanceRefreshStatusSchema>

export const IntPercentSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type IntPercent = v.InferOutput<typeof IntPercentSchema>

export const InstancesToUpdateSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type InstancesToUpdate = v.InferOutput<typeof InstancesToUpdateSchema>

export const InstanceRefreshLivePoolProgressSchema = v.pipe(
  v.partial(
    v.object({
      PercentageComplete: v.intersect([
        IntPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of instances in the Auto Scaling group that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
          ),
        ),
      ]),
      InstancesToUpdate: v.intersect([
        InstancesToUpdateSchema,
        v.pipe(v.any(), v.description('The number of instances remaining to update.')),
      ]),
    }),
  ),
  v.description('Reports progress on replacing instances that are in the Auto Scaling group.'),
)

export type InstanceRefreshLivePoolProgress = v.InferOutput<
  typeof InstanceRefreshLivePoolProgressSchema
>

export const InstanceRefreshWarmPoolProgressSchema = v.pipe(
  v.partial(
    v.object({
      PercentageComplete: v.intersect([
        IntPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "The percentage of instances in the warm pool that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
          ),
        ),
      ]),
      InstancesToUpdate: v.intersect([
        InstancesToUpdateSchema,
        v.pipe(v.any(), v.description('The number of instances remaining to update.')),
      ]),
    }),
  ),
  v.description('Reports progress on replacing instances that are in the warm pool.'),
)

export type InstanceRefreshWarmPoolProgress = v.InferOutput<
  typeof InstanceRefreshWarmPoolProgressSchema
>

export const InstanceRefreshProgressDetailsSchema = v.pipe(
  v.partial(
    v.object({
      LivePoolProgress: v.intersect([
        InstanceRefreshLivePoolProgressSchema,
        v.pipe(
          v.any(),
          v.description(
            'Reports progress on replacing instances that are in the Auto Scaling group.',
          ),
        ),
      ]),
      WarmPoolProgress: v.intersect([
        InstanceRefreshWarmPoolProgressSchema,
        v.pipe(
          v.any(),
          v.description('Reports progress on replacing instances that are in the warm pool.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
  ),
)

export type InstanceRefreshProgressDetails = v.InferOutput<
  typeof InstanceRefreshProgressDetailsSchema
>

export const RefreshInstanceWarmupSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type RefreshInstanceWarmup = v.InferOutput<typeof RefreshInstanceWarmupSchema>

export const NonZeroIntPercentSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type NonZeroIntPercent = v.InferOutput<typeof NonZeroIntPercentSchema>

export const CheckpointPercentagesSchema = v.array(NonZeroIntPercentSchema)

export type CheckpointPercentages = v.InferOutput<typeof CheckpointPercentagesSchema>

export const CheckpointDelaySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(172800),
)

export type CheckpointDelay = v.InferOutput<typeof CheckpointDelaySchema>

export const SkipMatchingSchema = v.boolean()

export type SkipMatching = v.InferOutput<typeof SkipMatchingSchema>

export const AutoRollbackSchema = v.boolean()

export type AutoRollback = v.InferOutput<typeof AutoRollbackSchema>

export const ScaleInProtectedInstancesSchema = v.picklist(['Refresh', 'Ignore', 'Wait'])

export type ScaleInProtectedInstances = v.InferOutput<typeof ScaleInProtectedInstancesSchema>

export const StandbyInstancesSchema = v.picklist(['Terminate', 'Ignore', 'Wait'])

export type StandbyInstances = v.InferOutput<typeof StandbyInstancesSchema>

export const AlarmListSchema = v.array(XmlStringMaxLen255Schema)

export type AlarmList = v.InferOutput<typeof AlarmListSchema>

export const AlarmSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      Alarms: v.intersect([
        AlarmListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the CloudWatch alarm specification to use in an instance refresh.'),
)

export type AlarmSpecification = v.InferOutput<typeof AlarmSpecificationSchema>

export const RefreshPreferencesSchema = v.pipe(
  v.partial(
    v.object({
      MinHealthyPercentage: v.intersect([
        IntPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
          ),
        ),
      ]),
      InstanceWarmup: v.intersect([
        RefreshInstanceWarmupSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
          ),
        ),
      ]),
      CheckpointPercentages: v.intersect([
        CheckpointPercentagesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
      CheckpointDelay: v.intersect([
        CheckpointDelaySchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
          ),
        ),
      ]),
      SkipMatching: v.intersect([
        SkipMatchingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
      AutoRollback: v.intersect([
        AutoRollbackSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
      ScaleInProtectedInstances: v.intersect([
        ScaleInProtectedInstancesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
          ),
        ),
      ]),
      StandbyInstances: v.intersect([
        StandbyInstancesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
          ),
        ),
      ]),
      AlarmSpecification: v.intersect([
        AlarmSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the preferences for an instance refresh.'),
)

export type RefreshPreferences = v.InferOutput<typeof RefreshPreferencesSchema>

export const DesiredConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      LaunchTemplate: v.intersect([
        LaunchTemplateSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          ),
        ),
      ]),
      MixedInstancesPolicy: v.intersect([
        MixedInstancesPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
  ),
)

export type DesiredConfiguration = v.InferOutput<typeof DesiredConfigurationSchema>

export const RollbackDetailsSchema = v.pipe(
  v.partial(
    v.object({
      RollbackReason: v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for this instance refresh rollback (for example, whether a manual or automatic rollback was initiated).',
          ),
        ),
      ]),
      RollbackStartTime: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The date and time at which the rollback began.')),
      ]),
      PercentageCompleteOnRollback: v.intersect([
        IntPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the value of <code>PercentageComplete</code> at the time the rollback started.',
          ),
        ),
      ]),
      InstancesToUpdateOnRollback: v.intersect([
        InstancesToUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the value of <code>InstancesToUpdate</code> at the time the rollback started.',
          ),
        ),
      ]),
      ProgressDetailsOnRollback: v.intersect([
        InstanceRefreshProgressDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details about an instance refresh rollback.'),
)

export type RollbackDetails = v.InferOutput<typeof RollbackDetailsSchema>

export const InstanceRefreshSchema = v.pipe(
  v.partial(
    v.object({
      InstanceRefreshId: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The instance refresh ID.')),
      ]),
      AutoScalingGroupName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
      ]),
      Status: v.intersect([
        InstanceRefreshStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status for the instance refresh operation:</p> <ul> <li> <p> <code>Pending</code> - The request was created, but the instance refresh has not started.</p> </li> <li> <p> <code>InProgress</code> - An instance refresh is in progress.</p> </li> <li> <p> <code>Successful</code> - An instance refresh completed successfully.</p> </li> <li> <p> <code>Failed</code> - An instance refresh failed to complete. You can troubleshoot using the status reason and the scaling activities. </p> </li> <li> <p> <code>Cancelling</code> - An ongoing instance refresh is being cancelled.</p> </li> <li> <p> <code>Cancelled</code> - The instance refresh is cancelled. </p> </li> <li> <p> <code>RollbackInProgress</code> - An instance refresh is being rolled back.</p> </li> <li> <p> <code>RollbackFailed</code> - The rollback failed to complete. You can troubleshoot using the status reason and the scaling activities.</p> </li> <li> <p> <code>RollbackSuccessful</code> - The rollback completed successfully.</p> </li> </ul>',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description('The explanation for the specific status assigned to this operation.'),
        ),
      ]),
      StartTime: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The date and time at which the instance refresh began.')),
      ]),
      EndTime: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The date and time at which the instance refresh ended.')),
      ]),
      PercentageComplete: v.intersect([
        IntPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The percentage of the instance refresh that is complete. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.</p> <note> <p> <code>PercentageComplete</code> does not include instances that are replaced during a rollback. This value gradually goes back down to zero during a rollback.</p> </note>",
          ),
        ),
      ]),
      InstancesToUpdate: v.intersect([
        InstancesToUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of instances remaining to update before the instance refresh is complete.</p> <note> <p>If you roll back the instance refresh, <code>InstancesToUpdate</code> shows you the number of instances that were not yet updated by the instance refresh. Therefore, these instances don't need to be replaced as part of the rollback.</p> </note>",
          ),
        ),
      ]),
      ProgressDetails: v.intersect([
        InstanceRefreshProgressDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional progress details for an Auto Scaling group that has a warm pool.',
          ),
        ),
      ]),
      Preferences: v.intersect([
        RefreshPreferencesSchema,
        v.pipe(v.any(), v.description('The preferences for an instance refresh.')),
      ]),
      DesiredConfiguration: v.intersect([
        DesiredConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Describes the desired configuration for the instance refresh.'),
        ),
      ]),
      RollbackDetails: v.intersect([
        RollbackDetailsSchema,
        v.pipe(v.any(), v.description('The rollback details.')),
      ]),
    }),
  ),
  v.description('Describes an instance refresh for an Auto Scaling group. '),
)

export type InstanceRefresh = v.InferOutput<typeof InstanceRefreshSchema>

export const InstanceRefreshesSchema = v.array(InstanceRefreshSchema)

export type InstanceRefreshes = v.InferOutput<typeof InstanceRefreshesSchema>

export const DescribeInstanceRefreshesAnswerSchema = v.pipe(
  v.partial(
    v.object({
      InstanceRefreshes: v.intersect([
        InstanceRefreshesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance refreshes for the specified group, sorted by creation timestamp in descending order.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeInstanceRefreshesAnswer = v.InferOutput<
  typeof DescribeInstanceRefreshesAnswerSchema
>

export const SecurityGroupsSchema = v.array(XmlStringSchema)

export type SecurityGroups = v.InferOutput<typeof SecurityGroupsSchema>

export const ClassicLinkVPCSecurityGroupsSchema = v.array(XmlStringMaxLen255Schema)

export type ClassicLinkVPCSecurityGroups = v.InferOutput<typeof ClassicLinkVPCSecurityGroupsSchema>

export const XmlStringUserDataSchema = v.pipe(v.string(), v.maxCodePoints(21847))

export type XmlStringUserData = v.InferOutput<typeof XmlStringUserDataSchema>

export const BlockDeviceMappingsSchema = v.array(BlockDeviceMappingSchema)

export type BlockDeviceMappings = v.InferOutput<typeof BlockDeviceMappingsSchema>

export const InstanceMonitoringSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        MonitoringEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes whether detailed monitoring is enabled for the Auto Scaling instances.'),
)

export type InstanceMonitoring = v.InferOutput<typeof InstanceMonitoringSchema>

export const SpotPriceSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type SpotPrice = v.InferOutput<typeof SpotPriceSchema>

export const EbsOptimizedSchema = v.boolean()

export type EbsOptimized = v.InferOutput<typeof EbsOptimizedSchema>

export const AssociatePublicIpAddressSchema = v.boolean()

export type AssociatePublicIpAddress = v.InferOutput<typeof AssociatePublicIpAddressSchema>

export const InstanceMetadataOptionsSchema = v.pipe(
  v.partial(
    v.object({
      HttpTokens: v.intersect([
        InstanceMetadataHttpTokensStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
          ),
        ),
      ]),
      HttpPutResponseHopLimit: v.intersect([
        InstanceMetadataHttpPutResponseHopLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
          ),
        ),
      ]),
      HttpEndpoint: v.intersect([
        InstanceMetadataEndpointStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  ),
)

export type InstanceMetadataOptions = v.InferOutput<typeof InstanceMetadataOptionsSchema>

export const LaunchConfigurationSchema = v.pipe(
  v.object({
    LaunchConfigurationName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the launch configuration.')),
    ]),
    LaunchConfigurationARN: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the launch configuration.'),
        ),
      ]),
    ),
    ImageId: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Amazon Machine Image (AMI) to use to launch your EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Find a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        ),
      ),
    ]),
    KeyName: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the key pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 Key Pairs</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
          ),
        ),
      ]),
    ),
    SecurityGroups: v.optional(
      v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list that contains the security groups to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
          ),
        ),
      ]),
    ),
    ClassicLinkVPCId: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('Available for backward compatibility.')),
      ]),
    ),
    ClassicLinkVPCSecurityGroups: v.optional(
      v.intersect([
        ClassicLinkVPCSecurityGroupsSchema,
        v.pipe(v.any(), v.description('Available for backward compatibility.')),
      ]),
    ),
    UserData: v.optional(
      v.intersect([
        XmlStringUserDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
          ),
        ),
      ]),
    ),
    InstanceType: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The instance type for the instances. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        ),
      ),
    ]),
    KernelId: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The ID of the kernel associated with the AMI.')),
      ]),
    ),
    RamdiskId: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The ID of the RAM disk associated with the AMI.')),
      ]),
    ),
    BlockDeviceMappings: v.optional(
      v.intersect([
        BlockDeviceMappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
          ),
        ),
      ]),
    ),
    InstanceMonitoring: v.optional(
      v.intersect([
        InstanceMonitoringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    SpotPrice: v.optional(
      v.intersect([
        SpotPriceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-launch-spot-instances.html">Requesting Spot Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          ),
        ),
      ]),
    ),
    IamInstanceProfile: v.optional(
      v.intersect([
        XmlStringMaxLen1600Schema,
        v.pipe(
          v.any(),
          v.description(
            'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          ),
        ),
      ]),
    ),
    CreatedTime: v.intersect([
      TimestampTypeSchema,
      v.pipe(v.any(), v.description('The creation date and time for the launch configuration.')),
    ]),
    EbsOptimized: v.optional(
      v.intersect([
        EbsOptimizedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-Optimized Instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
          ),
        ),
      ]),
    ),
    AssociatePublicIpAddress: v.optional(
      v.intersect([
        AssociatePublicIpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          ),
        ),
      ]),
    ),
    PlacementTenancy: v.optional(
      v.intersect([
        XmlStringMaxLen64Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    MetadataOptions: v.optional(
      v.intersect([
        InstanceMetadataOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes a launch configuration.'),
)

export type LaunchConfiguration = v.InferOutput<typeof LaunchConfigurationSchema>

export const LaunchConfigurationsSchema = v.array(LaunchConfigurationSchema)

export type LaunchConfigurations = v.InferOutput<typeof LaunchConfigurationsSchema>

export const LaunchConfigurationsTypeSchema = v.pipe(
  v.object({
    LaunchConfigurations: v.intersect([
      LaunchConfigurationsSchema,
      v.pipe(v.any(), v.description('The launch configurations.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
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
  }),
)

export type LaunchConfigurationsType = v.InferOutput<typeof LaunchConfigurationsTypeSchema>

export const DescribeLifecycleHookTypesAnswerSchema = v.pipe(
  v.partial(
    v.object({
      LifecycleHookTypes: v.intersect([
        AutoScalingNotificationTypesSchema,
        v.pipe(v.any(), v.description('The lifecycle hook types.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        LifecycleHookTypes: [
          'autoscaling:EC2_INSTANCE_LAUNCHING',
          'autoscaling:EC2_INSTANCE_TERMINATING',
        ],
      },
    ],
  }),
)

export type DescribeLifecycleHookTypesAnswer = v.InferOutput<
  typeof DescribeLifecycleHookTypesAnswerSchema
>

export const GlobalTimeoutSchema = v.pipe(v.number(), v.integer())

export type GlobalTimeout = v.InferOutput<typeof GlobalTimeoutSchema>

export const LifecycleHookSchema = v.pipe(
  v.partial(
    v.object({
      LifecycleHookName: v.intersect([
        AsciiStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the lifecycle hook.')),
      ]),
      AutoScalingGroupName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description('The name of the Auto Scaling group for the lifecycle hook.'),
        ),
      ]),
      LifecycleTransition: v.intersect([
        LifecycleTransitionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lifecycle transition.</p> <p>Valid values: <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> | <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p>',
          ),
        ),
      ]),
      NotificationTargetARN: v.intersect([
        NotificationTargetResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook.',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target (an Amazon SNS topic or an Amazon SQS queue).',
          ),
        ),
      ]),
      NotificationMetadata: v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the notification target.',
          ),
        ),
      ]),
      HeartbeatTimeout: v.intersect([
        HeartbeatTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum time, in seconds, that can elapse before the lifecycle hook times out. If the lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the <code>DefaultResult</code> property.',
          ),
        ),
      ]),
      GlobalTimeout: v.intersect([
        GlobalTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum time, in seconds, that an instance can remain in a wait state. The maximum is 172800 seconds (48 hours) or 100 times <code>HeartbeatTimeout</code>, whichever is smaller.',
          ),
        ),
      ]),
      DefaultResult: v.intersect([
        LifecycleActionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a lifecycle hook. A lifecycle hook lets you create solutions that are aware of events in the Auto Scaling instance lifecycle, and then perform a custom action on instances when the corresponding lifecycle event occurs.',
  ),
)

export type LifecycleHook = v.InferOutput<typeof LifecycleHookSchema>

export const LifecycleHooksSchema = v.array(LifecycleHookSchema)

export type LifecycleHooks = v.InferOutput<typeof LifecycleHooksSchema>

export const DescribeLifecycleHooksAnswerSchema = v.pipe(
  v.partial(
    v.object({
      LifecycleHooks: v.intersect([
        LifecycleHooksSchema,
        v.pipe(v.any(), v.description('The lifecycle hooks for the specified group.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeLifecycleHooksAnswer = v.InferOutput<typeof DescribeLifecycleHooksAnswerSchema>

export const LoadBalancerTargetGroupStateSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerTargetGroupARN: v.intersect([
        XmlStringMaxLen511Schema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
      ]),
      State: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the target group.</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the target group.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the target group. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the target group.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the state of a target group.'),
)

export type LoadBalancerTargetGroupState = v.InferOutput<typeof LoadBalancerTargetGroupStateSchema>

export const LoadBalancerTargetGroupStatesSchema = v.array(LoadBalancerTargetGroupStateSchema)

export type LoadBalancerTargetGroupStates = v.InferOutput<
  typeof LoadBalancerTargetGroupStatesSchema
>

export const DescribeLoadBalancerTargetGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerTargetGroups: v.intersect([
        LoadBalancerTargetGroupStatesSchema,
        v.pipe(v.any(), v.description('Information about the target groups.')),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeLoadBalancerTargetGroupsResponse = v.InferOutput<
  typeof DescribeLoadBalancerTargetGroupsResponseSchema
>

export const LoadBalancerStateSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the load balancer.')),
      ]),
      State: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One of the following load balancer states:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the state of a Classic Load Balancer.'),
)

export type LoadBalancerState = v.InferOutput<typeof LoadBalancerStateSchema>

export const LoadBalancerStatesSchema = v.array(LoadBalancerStateSchema)

export type LoadBalancerStates = v.InferOutput<typeof LoadBalancerStatesSchema>

export const DescribeLoadBalancersResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancers: v.intersect([
        LoadBalancerStatesSchema,
        v.pipe(v.any(), v.description('The load balancers.')),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [{ LoadBalancers: [{ LoadBalancerName: 'my-load-balancer', State: 'Added' }] }],
  }),
)

export type DescribeLoadBalancersResponse = v.InferOutput<
  typeof DescribeLoadBalancersResponseSchema
>

export const MetricCollectionTypeSchema = v.pipe(
  v.partial(
    v.object({
      Metric: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a metric.'),
)

export type MetricCollectionType = v.InferOutput<typeof MetricCollectionTypeSchema>

export const MetricCollectionTypesSchema = v.array(MetricCollectionTypeSchema)

export type MetricCollectionTypes = v.InferOutput<typeof MetricCollectionTypesSchema>

export const MetricGranularityTypeSchema = v.pipe(
  v.partial(
    v.object({
      Granularity: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description('The granularity. The only valid value is <code>1Minute</code>.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a granularity of a metric.'),
)

export type MetricGranularityType = v.InferOutput<typeof MetricGranularityTypeSchema>

export const MetricGranularityTypesSchema = v.array(MetricGranularityTypeSchema)

export type MetricGranularityTypes = v.InferOutput<typeof MetricGranularityTypesSchema>

export const DescribeMetricCollectionTypesAnswerSchema = v.pipe(
  v.partial(
    v.object({
      Metrics: v.intersect([
        MetricCollectionTypesSchema,
        v.pipe(v.any(), v.description('The metrics.')),
      ]),
      Granularities: v.intersect([
        MetricGranularityTypesSchema,
        v.pipe(v.any(), v.description('The granularities for the metrics.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeMetricCollectionTypesAnswer = v.InferOutput<
  typeof DescribeMetricCollectionTypesAnswerSchema
>

export const NotificationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AutoScalingGroupName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
      ]),
      TopicARN: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Amazon SNS topic.')),
      ]),
      NotificationType: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One of the following event notification types:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH_ERROR</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE_ERROR</code> </p> </li> <li> <p> <code>autoscaling:TEST_NOTIFICATION</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a notification.'),
)

export type NotificationConfiguration = v.InferOutput<typeof NotificationConfigurationSchema>

export const NotificationConfigurationsSchema = v.array(NotificationConfigurationSchema)

export type NotificationConfigurations = v.InferOutput<typeof NotificationConfigurationsSchema>

export const DescribeNotificationConfigurationsAnswerSchema = v.pipe(
  v.object({
    NotificationConfigurations: v.intersect([
      NotificationConfigurationsSchema,
      v.pipe(v.any(), v.description('The notification configurations.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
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
  }),
)

export type DescribeNotificationConfigurationsAnswer = v.InferOutput<
  typeof DescribeNotificationConfigurationsAnswerSchema
>

export const MinAdjustmentStepSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ deprecated: true }),
)

export type MinAdjustmentStep = v.InferOutput<typeof MinAdjustmentStepSchema>

export const MinAdjustmentMagnitudeSchema = v.pipe(v.number(), v.integer())

export type MinAdjustmentMagnitude = v.InferOutput<typeof MinAdjustmentMagnitudeSchema>

export const PolicyIncrementSchema = v.pipe(v.number(), v.integer())

export type PolicyIncrement = v.InferOutput<typeof PolicyIncrementSchema>

export const MetricScaleSchema = v.number()

export type MetricScale = v.InferOutput<typeof MetricScaleSchema>

export const StepAdjustmentSchema = v.pipe(
  v.object({
    MetricIntervalLowerBound: v.optional(
      v.intersect([
        MetricScaleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
          ),
        ),
      ]),
    ),
    MetricIntervalUpperBound: v.optional(
      v.intersect([
        MetricScaleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
          ),
        ),
      ]),
    ),
    ScalingAdjustment: v.intersect([
      PolicyIncrementSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type StepAdjustment = v.InferOutput<typeof StepAdjustmentSchema>

export const StepAdjustmentsSchema = v.array(StepAdjustmentSchema)

export type StepAdjustments = v.InferOutput<typeof StepAdjustmentsSchema>

export const EstimatedInstanceWarmupSchema = v.pipe(v.number(), v.integer())

export type EstimatedInstanceWarmup = v.InferOutput<typeof EstimatedInstanceWarmupSchema>

export const AlarmSchema = v.pipe(
  v.partial(
    v.object({
      AlarmName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the alarm.')),
      ]),
      AlarmARN: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the alarm.')),
      ]),
    }),
  ),
  v.description('Describes an alarm.'),
)

export type Alarm = v.InferOutput<typeof AlarmSchema>

export const AlarmsSchema = v.array(AlarmSchema)

export type Alarms = v.InferOutput<typeof AlarmsSchema>

export const MetricTypeSchema = v.picklist([
  'ASGAverageCPUUtilization',
  'ASGAverageNetworkIn',
  'ASGAverageNetworkOut',
  'ALBRequestCountPerTarget',
])

export type MetricType = v.InferOutput<typeof MetricTypeSchema>

export const PredefinedMetricSpecificationSchema = v.pipe(
  v.object({
    PredefinedMetricType: v.intersect([
      MetricTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metric type. The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> - Average CPU utilization of the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkIn</code> - Average number of bytes received on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkOut</code> - Average number of bytes sent out on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> - Average Application Load Balancer request count per target for your Auto Scaling group.</p> </li> </ul>',
        ),
      ),
    ]),
    ResourceLabel: v.optional(
      v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a predefined metric for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.',
  ),
)

export type PredefinedMetricSpecification = v.InferOutput<
  typeof PredefinedMetricSpecificationSchema
>

export const MetricNameSchema = v.string()

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricNamespaceSchema = v.string()

export type MetricNamespace = v.InferOutput<typeof MetricNamespaceSchema>

export const MetricDimensionNameSchema = v.string()

export type MetricDimensionName = v.InferOutput<typeof MetricDimensionNameSchema>

export const MetricDimensionValueSchema = v.string()

export type MetricDimensionValue = v.InferOutput<typeof MetricDimensionValueSchema>

export const MetricDimensionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      MetricDimensionNameSchema,
      v.pipe(v.any(), v.description('The name of the dimension.')),
    ]),
    Value: v.intersect([
      MetricDimensionValueSchema,
      v.pipe(v.any(), v.description('The value of the dimension.')),
    ]),
  }),
  v.description('Describes the dimension of a metric.'),
)

export type MetricDimension = v.InferOutput<typeof MetricDimensionSchema>

export const MetricDimensionsSchema = v.array(MetricDimensionSchema)

export type MetricDimensions = v.InferOutput<typeof MetricDimensionsSchema>

export const MetricStatisticSchema = v.picklist([
  'Average',
  'Minimum',
  'Maximum',
  'SampleCount',
  'Sum',
])

export type MetricStatistic = v.InferOutput<typeof MetricStatisticSchema>

export const MetricUnitSchema = v.string()

export type MetricUnit = v.InferOutput<typeof MetricUnitSchema>

export const MetricSchema = v.pipe(
  v.object({
    Namespace: v.intersect([
      MetricNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
        ),
      ),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric.')),
    ]),
    Dimensions: v.optional(
      v.intersect([
        MetricDimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a specific metric. '),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const XmlStringMetricStatSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type XmlStringMetricStat = v.InferOutput<typeof XmlStringMetricStatSchema>

export const TargetTrackingMetricStatSchema = v.pipe(
  v.object({
    Metric: v.intersect([MetricSchema, v.pipe(v.any(), v.description('The metric to use.'))]),
    Stat: v.intersect([
      XmlStringMetricStatSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
        ),
      ),
    ]),
    Unit: v.optional(
      v.intersect([
        MetricUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  ),
)

export type TargetTrackingMetricStat = v.InferOutput<typeof TargetTrackingMetricStatSchema>

export const XmlStringMetricLabelSchema = v.pipe(v.string(), v.maxCodePoints(2047))

export type XmlStringMetricLabel = v.InferOutput<typeof XmlStringMetricLabelSchema>

export const ReturnDataSchema = v.boolean()

export type ReturnData = v.InferOutput<typeof ReturnDataSchema>

export const TargetTrackingMetricDataQuerySchema = v.pipe(
  v.object({
    Id: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
        ),
      ),
    ]),
    Expression: v.optional(
      v.intersect([
        XmlStringMaxLen2047Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          ),
        ),
      ]),
    ),
    MetricStat: v.optional(
      v.intersect([
        TargetTrackingMetricStatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          ),
        ),
      ]),
    ),
    Label: v.optional(
      v.intersect([
        XmlStringMetricLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
          ),
        ),
      ]),
    ),
    ReturnData: v.optional(
      v.intersect([
        ReturnDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
  ),
)

export type TargetTrackingMetricDataQuery = v.InferOutput<
  typeof TargetTrackingMetricDataQuerySchema
>

export const TargetTrackingMetricDataQueriesSchema = v.array(TargetTrackingMetricDataQuerySchema)

export type TargetTrackingMetricDataQueries = v.InferOutput<
  typeof TargetTrackingMetricDataQueriesSchema
>

export const CustomizedMetricSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
          ),
        ),
      ]),
      Namespace: v.intersect([
        MetricNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the metric.')),
      ]),
      Dimensions: v.intersect([
        MetricDimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
          ),
        ),
      ]),
      Statistic: v.intersect([
        MetricStatisticSchema,
        v.pipe(v.any(), v.description('The statistic of the metric.')),
      ]),
      Unit: v.intersect([
        MetricUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
          ),
        ),
      ]),
      Metrics: v.intersect([
        TargetTrackingMetricDataQueriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
  ),
)

export type CustomizedMetricSpecification = v.InferOutput<
  typeof CustomizedMetricSpecificationSchema
>

export const DisableScaleInSchema = v.boolean()

export type DisableScaleIn = v.InferOutput<typeof DisableScaleInSchema>

export const TargetTrackingConfigurationSchema = v.pipe(
  v.object({
    PredefinedMetricSpecification: v.optional(
      v.intersect([
        PredefinedMetricSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A predefined metric. You must specify either a predefined metric or a customized metric.',
          ),
        ),
      ]),
    ),
    CustomizedMetricSpecification: v.optional(
      v.intersect([
        CustomizedMetricSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A customized metric. You must specify either a predefined metric or a customized metric.',
          ),
        ),
      ]),
    ),
    TargetValue: v.intersect([
      MetricScaleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
        ),
      ),
    ]),
    DisableScaleIn: v.optional(
      v.intersect([
        DisableScaleInSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  ),
)

export type TargetTrackingConfiguration = v.InferOutput<typeof TargetTrackingConfigurationSchema>

export const ScalingPolicyEnabledSchema = v.boolean()

export type ScalingPolicyEnabled = v.InferOutput<typeof ScalingPolicyEnabledSchema>

export const PredefinedMetricPairTypeSchema = v.picklist([
  'ASGCPUUtilization',
  'ASGNetworkIn',
  'ASGNetworkOut',
  'ALBRequestCount',
])

export type PredefinedMetricPairType = v.InferOutput<typeof PredefinedMetricPairTypeSchema>

export const PredictiveScalingPredefinedMetricPairSchema = v.pipe(
  v.object({
    PredefinedMetricType: v.intersect([
      PredefinedMetricPairTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Indicates which metrics to use. There are two different types of metrics for each metric type: one is a load metric and one is a scaling metric. For example, if the metric type is <code>ASGCPUUtilization</code>, the Auto Scaling group's total CPU metric is used as the load metric, and the average CPU metric is used for the scaling metric.",
        ),
      ),
    ]),
    ResourceLabel: v.optional(
      v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the total and average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a metric pair for a predictive scaling policy. '),
)

export type PredictiveScalingPredefinedMetricPair = v.InferOutput<
  typeof PredictiveScalingPredefinedMetricPairSchema
>

export const PredefinedScalingMetricTypeSchema = v.picklist([
  'ASGAverageCPUUtilization',
  'ASGAverageNetworkIn',
  'ASGAverageNetworkOut',
  'ALBRequestCountPerTarget',
])

export type PredefinedScalingMetricType = v.InferOutput<typeof PredefinedScalingMetricTypeSchema>

export const PredictiveScalingPredefinedScalingMetricSchema = v.pipe(
  v.object({
    PredefinedMetricType: v.intersect([
      PredefinedScalingMetricTypeSchema,
      v.pipe(v.any(), v.description('The metric type.')),
    ]),
    ResourceLabel: v.optional(
      v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Describes a scaling metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  ),
)

export type PredictiveScalingPredefinedScalingMetric = v.InferOutput<
  typeof PredictiveScalingPredefinedScalingMetricSchema
>

export const PredefinedLoadMetricTypeSchema = v.picklist([
  'ASGTotalCPUUtilization',
  'ASGTotalNetworkIn',
  'ASGTotalNetworkOut',
  'ALBTargetGroupRequestCount',
])

export type PredefinedLoadMetricType = v.InferOutput<typeof PredefinedLoadMetricTypeSchema>

export const PredictiveScalingPredefinedLoadMetricSchema = v.pipe(
  v.object({
    PredefinedMetricType: v.intersect([
      PredefinedLoadMetricTypeSchema,
      v.pipe(v.any(), v.description('The metric type.')),
    ]),
    ResourceLabel: v.optional(
      v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Describes a load metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  ),
)

export type PredictiveScalingPredefinedLoadMetric = v.InferOutput<
  typeof PredictiveScalingPredefinedLoadMetricSchema
>

export const MetricStatSchema = v.pipe(
  v.object({
    Metric: v.intersect([
      MetricSchema,
      v.pipe(
        v.any(),
        v.description(
          'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
        ),
      ),
    ]),
    Stat: v.intersect([
      XmlStringMetricStatSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
        ),
      ),
    ]),
    Unit: v.optional(
      v.intersect([
        MetricUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  ),
)

export type MetricStat = v.InferOutput<typeof MetricStatSchema>

export const MetricDataQuerySchema = v.pipe(
  v.object({
    Id: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
        ),
      ),
    ]),
    Expression: v.optional(
      v.intersect([
        XmlStringMaxLen1023Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          ),
        ),
      ]),
    ),
    MetricStat: v.optional(
      v.intersect([
        MetricStatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
          ),
        ),
      ]),
    ),
    Label: v.optional(
      v.intersect([
        XmlStringMetricLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
          ),
        ),
      ]),
    ),
    ReturnData: v.optional(
      v.intersect([
        ReturnDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type MetricDataQuery = v.InferOutput<typeof MetricDataQuerySchema>

export const MetricDataQueriesSchema = v.array(MetricDataQuerySchema)

export type MetricDataQueries = v.InferOutput<typeof MetricDataQueriesSchema>

export const PredictiveScalingCustomizedScalingMetricSchema = v.pipe(
  v.object({
    MetricDataQueries: v.intersect([
      MetricDataQueriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
        ),
      ),
    ]),
  }),
  v.description('Describes a custom scaling metric for a predictive scaling policy.'),
)

export type PredictiveScalingCustomizedScalingMetric = v.InferOutput<
  typeof PredictiveScalingCustomizedScalingMetricSchema
>

export const PredictiveScalingCustomizedLoadMetricSchema = v.pipe(
  v.object({
    MetricDataQueries: v.intersect([
      MetricDataQueriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
        ),
      ),
    ]),
  }),
  v.description('Describes a custom load metric for a predictive scaling policy.'),
)

export type PredictiveScalingCustomizedLoadMetric = v.InferOutput<
  typeof PredictiveScalingCustomizedLoadMetricSchema
>

export const PredictiveScalingCustomizedCapacityMetricSchema = v.pipe(
  v.object({
    MetricDataQueries: v.intersect([
      MetricDataQueriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
        ),
      ),
    ]),
  }),
  v.description('Describes a customized capacity metric for a predictive scaling policy.'),
)

export type PredictiveScalingCustomizedCapacityMetric = v.InferOutput<
  typeof PredictiveScalingCustomizedCapacityMetricSchema
>

export const PredictiveScalingMetricSpecificationSchema = v.pipe(
  v.object({
    TargetValue: v.intersect([
      MetricScaleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
        ),
      ),
    ]),
    PredefinedMetricPairSpecification: v.optional(
      v.intersect([
        PredictiveScalingPredefinedMetricPairSchema,
        v.pipe(
          v.any(),
          v.description(
            'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
          ),
        ),
      ]),
    ),
    PredefinedScalingMetricSpecification: v.optional(
      v.intersect([
        PredictiveScalingPredefinedScalingMetricSchema,
        v.pipe(v.any(), v.description('The predefined scaling metric specification.')),
      ]),
    ),
    PredefinedLoadMetricSpecification: v.optional(
      v.intersect([
        PredictiveScalingPredefinedLoadMetricSchema,
        v.pipe(v.any(), v.description('The predefined load metric specification.')),
      ]),
    ),
    CustomizedScalingMetricSpecification: v.optional(
      v.intersect([
        PredictiveScalingCustomizedScalingMetricSchema,
        v.pipe(v.any(), v.description('The customized scaling metric specification.')),
      ]),
    ),
    CustomizedLoadMetricSpecification: v.optional(
      v.intersect([
        PredictiveScalingCustomizedLoadMetricSchema,
        v.pipe(v.any(), v.description('The customized load metric specification.')),
      ]),
    ),
    CustomizedCapacityMetricSpecification: v.optional(
      v.intersect([
        PredictiveScalingCustomizedCapacityMetricSchema,
        v.pipe(v.any(), v.description('The customized capacity metric specification.')),
      ]),
    ),
  }),
  v.description(
    '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type PredictiveScalingMetricSpecification = v.InferOutput<
  typeof PredictiveScalingMetricSpecificationSchema
>

export const PredictiveScalingMetricSpecificationsSchema = v.array(
  PredictiveScalingMetricSpecificationSchema,
)

export type PredictiveScalingMetricSpecifications = v.InferOutput<
  typeof PredictiveScalingMetricSpecificationsSchema
>

export const PredictiveScalingModeSchema = v.picklist(['ForecastAndScale', 'ForecastOnly'])

export type PredictiveScalingMode = v.InferOutput<typeof PredictiveScalingModeSchema>

export const PredictiveScalingSchedulingBufferTimeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
)

export type PredictiveScalingSchedulingBufferTime = v.InferOutput<
  typeof PredictiveScalingSchedulingBufferTimeSchema
>

export const PredictiveScalingMaxCapacityBreachBehaviorSchema = v.picklist([
  'HonorMaxCapacity',
  'IncreaseMaxCapacity',
])

export type PredictiveScalingMaxCapacityBreachBehavior = v.InferOutput<
  typeof PredictiveScalingMaxCapacityBreachBehaviorSchema
>

export const PredictiveScalingMaxCapacityBufferSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100),
)

export type PredictiveScalingMaxCapacityBuffer = v.InferOutput<
  typeof PredictiveScalingMaxCapacityBufferSchema
>

export const PredictiveScalingConfigurationSchema = v.pipe(
  v.object({
    MetricSpecifications: v.intersect([
      PredictiveScalingMetricSpecificationsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
        ),
      ),
    ]),
    Mode: v.optional(
      v.intersect([
        PredictiveScalingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
          ),
        ),
      ]),
    ),
    SchedulingBufferTime: v.optional(
      v.intersect([
        PredictiveScalingSchedulingBufferTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
          ),
        ),
      ]),
    ),
    MaxCapacityBreachBehavior: v.optional(
      v.intersect([
        PredictiveScalingMaxCapacityBreachBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MaxCapacityBuffer: v.optional(
      v.intersect([
        PredictiveScalingMaxCapacityBufferSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  ),
)

export type PredictiveScalingConfiguration = v.InferOutput<
  typeof PredictiveScalingConfigurationSchema
>

export const ScalingPolicySchema = v.pipe(
  v.partial(
    v.object({
      AutoScalingGroupName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
      ]),
      PolicyName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the scaling policy.')),
      ]),
      PolicyARN: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the policy.')),
      ]),
      PolicyType: v.intersect([
        XmlStringMaxLen64Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          ),
        ),
      ]),
      AdjustmentType: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
          ),
        ),
      ]),
      MinAdjustmentStep: v.intersect([
        MinAdjustmentStepSchema,
        v.pipe(
          v.any(),
          v.description(
            'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
          ),
        ),
      ]),
      MinAdjustmentMagnitude: v.intersect([
        MinAdjustmentMagnitudeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. ',
          ),
        ),
      ]),
      ScalingAdjustment: v.intersect([
        PolicyIncrementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity.',
          ),
        ),
      ]),
      Cooldown: v.intersect([
        CooldownSchema,
        v.pipe(v.any(), v.description("The duration of the policy's cooldown period, in seconds.")),
      ]),
      StepAdjustments: v.intersect([
        StepAdjustmentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of adjustments that enable you to scale based on the size of the alarm breach.',
          ),
        ),
      ]),
      MetricAggregationType: v.intersect([
        XmlStringMaxLen32Schema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>.',
          ),
        ),
      ]),
      EstimatedInstanceWarmup: v.intersect([
        EstimatedInstanceWarmupSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics.',
          ),
        ),
      ]),
      Alarms: v.intersect([
        AlarmsSchema,
        v.pipe(v.any(), v.description('The CloudWatch alarms related to the policy.')),
      ]),
      TargetTrackingConfiguration: v.intersect([
        TargetTrackingConfigurationSchema,
        v.pipe(v.any(), v.description('A target tracking scaling policy.')),
      ]),
      Enabled: v.intersect([
        ScalingPolicyEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the policy is enabled (<code>true</code>) or disabled (<code>false</code>).',
          ),
        ),
      ]),
      PredictiveScalingConfiguration: v.intersect([
        PredictiveScalingConfigurationSchema,
        v.pipe(v.any(), v.description('A predictive scaling policy.')),
      ]),
    }),
  ),
  v.description('Describes a scaling policy.'),
)

export type ScalingPolicy = v.InferOutput<typeof ScalingPolicySchema>

export const ScalingPoliciesSchema = v.array(ScalingPolicySchema)

export type ScalingPolicies = v.InferOutput<typeof ScalingPoliciesSchema>

export const PoliciesTypeSchema = v.pipe(
  v.partial(
    v.object({
      ScalingPolicies: v.intersect([
        ScalingPoliciesSchema,
        v.pipe(v.any(), v.description('The scaling policies.')),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type PoliciesType = v.InferOutput<typeof PoliciesTypeSchema>

export const ScalingActivityStatusCodeSchema = v.picklist([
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

export type ScalingActivityStatusCode = v.InferOutput<typeof ScalingActivityStatusCodeSchema>

export const ProgressSchema = v.pipe(v.number(), v.integer())

export type Progress = v.InferOutput<typeof ProgressSchema>

export const AutoScalingGroupStateSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type AutoScalingGroupState = v.InferOutput<typeof AutoScalingGroupStateSchema>

export const ActivitySchema = v.pipe(
  v.object({
    ActivityId: v.intersect([
      XmlStringSchema,
      v.pipe(v.any(), v.description('The ID of the activity.')),
    ]),
    AutoScalingGroupName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
    Description: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('A friendly, more verbose description of the activity.')),
      ]),
    ),
    Cause: v.intersect([
      XmlStringMaxLen1023Schema,
      v.pipe(v.any(), v.description('The reason the activity began.')),
    ]),
    StartTime: v.intersect([
      TimestampTypeSchema,
      v.pipe(v.any(), v.description('The start time of the activity.')),
    ]),
    EndTime: v.optional(
      v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The end time of the activity.')),
      ]),
    ),
    StatusCode: v.intersect([
      ScalingActivityStatusCodeSchema,
      v.pipe(v.any(), v.description('The current status of the activity.')),
    ]),
    StatusMessage: v.optional(
      v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description('A friendly, more verbose description of the activity status.'),
        ),
      ]),
    ),
    Progress: v.optional(
      v.intersect([
        ProgressSchema,
        v.pipe(
          v.any(),
          v.description('A value between 0 and 100 that indicates the progress of the activity.'),
        ),
      ]),
    ),
    Details: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(v.any(), v.description('The details about the activity.')),
      ]),
    ),
    AutoScalingGroupState: v.optional(
      v.intersect([
        AutoScalingGroupStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the Auto Scaling group, which is either <code>InService</code> or <code>Deleted</code>.',
          ),
        ),
      ]),
    ),
    AutoScalingGroupARN: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Auto Scaling group.')),
      ]),
    ),
  }),
  v.description(
    'Describes scaling activity, which is a long-running process that represents a change to your Auto Scaling group, such as changing its size or replacing an instance.',
  ),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ActivitiesSchema = v.array(ActivitySchema)

export type Activities = v.InferOutput<typeof ActivitiesSchema>

export const ActivitiesTypeSchema = v.pipe(
  v.object({
    Activities: v.intersect([
      ActivitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scaling activities. Activities are sorted by start time. Activities still in progress are described first.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({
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
  }),
)

export type ActivitiesType = v.InferOutput<typeof ActivitiesTypeSchema>

export const ProcessTypeSchema = v.pipe(
  v.object({
    ProcessName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Describes a process type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  ),
)

export type ProcessType = v.InferOutput<typeof ProcessTypeSchema>

export const ProcessesSchema = v.array(ProcessTypeSchema)

export type Processes = v.InferOutput<typeof ProcessesSchema>

export const ProcessesTypeSchema = v.pipe(
  v.partial(
    v.object({
      Processes: v.intersect([
        ProcessesSchema,
        v.pipe(v.any(), v.description('The names of the process types.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ProcessesType = v.InferOutput<typeof ProcessesTypeSchema>

export const ScheduledUpdateGroupActionSchema = v.pipe(
  v.partial(
    v.object({
      AutoScalingGroupName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
      ]),
      ScheduledActionName: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the scheduled action.')),
      ]),
      ScheduledActionARN: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the scheduled action.')),
      ]),
      Time: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('This property is no longer used.')),
      ]),
      StartTime: v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time in UTC for this action to start. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time in UTC for the recurring schedule to end. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
          ),
        ),
      ]),
      Recurrence: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The recurring schedule for the action, in Unix cron syntax format.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p>',
          ),
        ),
      ]),
      MinSize: v.intersect([
        AutoScalingGroupMinSizeSchema,
        v.pipe(v.any(), v.description('The minimum size of the Auto Scaling group.')),
      ]),
      MaxSize: v.intersect([
        AutoScalingGroupMaxSizeSchema,
        v.pipe(v.any(), v.description('The maximum size of the Auto Scaling group.')),
      ]),
      DesiredCapacity: v.intersect([
        AutoScalingGroupDesiredCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
          ),
        ),
      ]),
      TimeZone: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(v.any(), v.description('The time zone for the cron expression.')),
      ]),
    }),
  ),
  v.description('Describes a scheduled scaling action.'),
)

export type ScheduledUpdateGroupAction = v.InferOutput<typeof ScheduledUpdateGroupActionSchema>

export const ScheduledUpdateGroupActionsSchema = v.array(ScheduledUpdateGroupActionSchema)

export type ScheduledUpdateGroupActions = v.InferOutput<typeof ScheduledUpdateGroupActionsSchema>

export const ScheduledActionsTypeSchema = v.pipe(
  v.partial(
    v.object({
      ScheduledUpdateGroupActions: v.intersect([
        ScheduledUpdateGroupActionsSchema,
        v.pipe(v.any(), v.description('The scheduled actions.')),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ScheduledActionsType = v.InferOutput<typeof ScheduledActionsTypeSchema>

export const TagsTypeSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagDescriptionListSchema,
        v.pipe(v.any(), v.description('One or more tags.')),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type TagsType = v.InferOutput<typeof TagsTypeSchema>

export const DescribeTerminationPolicyTypesAnswerSchema = v.pipe(
  v.partial(
    v.object({
      TerminationPolicyTypes: v.intersect([
        TerminationPoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The termination policies supported by Amazon EC2 Auto Scaling: <code>OldestInstance</code>, <code>OldestLaunchConfiguration</code>, <code>NewestInstance</code>, <code>ClosestToNextInstanceHour</code>, <code>Default</code>, <code>OldestLaunchTemplate</code>, and <code>AllocationStrategy</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeTerminationPolicyTypesAnswer = v.InferOutput<
  typeof DescribeTerminationPolicyTypesAnswerSchema
>

export const TrafficSourceStateSchema = v.pipe(
  v.partial(
    v.object({
      TrafficSource: v.intersect([
        XmlStringMaxLen511Schema,
        v.pipe(
          v.any(),
          v.description(
            'This is replaced by <code>Identifier</code>.TrafficSource has been replaced by Identifier',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      State: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the current state of a traffic source.</p> <p>The state values are as follows:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer or target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer or target group.</p> </li> <li> <p> <code>InService</code> - For an Elastic Load Balancing load balancer or target group, at least one Auto Scaling instance passed an <code>ELB</code> health check. For VPC Lattice, at least one Auto Scaling instance passed an <code>VPC_LATTICE</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer or target group. If connection draining (deregistration delay) is enabled, Elastic Load Balancing or VPC Lattice waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer or target group.</p> </li> </ul>',
          ),
        ),
      ]),
      Identifier: v.intersect([
        XmlStringMaxLen511Schema,
        v.pipe(v.any(), v.description('The unique identifier of the traffic source.')),
      ]),
      Type: v.intersect([
        XmlStringMaxLen511Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the state of a traffic source.'),
)

export type TrafficSourceState = v.InferOutput<typeof TrafficSourceStateSchema>

export const TrafficSourceStatesSchema = v.array(TrafficSourceStateSchema)

export type TrafficSourceStates = v.InferOutput<typeof TrafficSourceStatesSchema>

export const DescribeTrafficSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      TrafficSources: v.intersect([
        TrafficSourceStatesSchema,
        v.pipe(v.any(), v.description('Information about the traffic sources.')),
      ]),
      NextToken: v.intersect([
        XmlStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeTrafficSourcesResponse = v.InferOutput<
  typeof DescribeTrafficSourcesResponseSchema
>

export const DescribeWarmPoolAnswerSchema = v.partial(
  v.object({
    WarmPoolConfiguration: v.intersect([
      WarmPoolConfigurationSchema,
      v.pipe(v.any(), v.description('The warm pool configuration details. ')),
    ]),
    Instances: v.intersect([
      InstancesSchema,
      v.pipe(v.any(), v.description('The instances that are currently in the warm pool.')),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeWarmPoolAnswer = v.InferOutput<typeof DescribeWarmPoolAnswerSchema>

export const DetachInstancesAnswerSchema = v.pipe(
  v.partial(
    v.object({
      Activities: v.intersect([
        ActivitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The activities related to detaching the instances from the Auto Scaling group.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DetachInstancesAnswer = v.InferOutput<typeof DetachInstancesAnswerSchema>

export const DetachLoadBalancerTargetGroupsResultTypeSchema = v.partial(v.object({}))

export type DetachLoadBalancerTargetGroupsResultType = v.InferOutput<
  typeof DetachLoadBalancerTargetGroupsResultTypeSchema
>

export const DetachLoadBalancersResultTypeSchema = v.partial(v.object({}))

export type DetachLoadBalancersResultType = v.InferOutput<
  typeof DetachLoadBalancersResultTypeSchema
>

export const DetachTrafficSourcesResultTypeSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type DetachTrafficSourcesResultType = v.InferOutput<
  typeof DetachTrafficSourcesResultTypeSchema
>

export const EnterStandbyAnswerSchema = v.pipe(
  v.partial(
    v.object({
      Activities: v.intersect([
        ActivitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The activities related to moving instances into <code>Standby</code> mode.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type EnterStandbyAnswer = v.InferOutput<typeof EnterStandbyAnswerSchema>

export const ExitStandbyAnswerSchema = v.pipe(
  v.partial(
    v.object({
      Activities: v.intersect([
        ActivitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The activities related to moving instances out of <code>Standby</code> mode.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ExitStandbyAnswer = v.InferOutput<typeof ExitStandbyAnswerSchema>

export const PredictiveScalingForecastTimestampsSchema = v.array(TimestampTypeSchema)

export type PredictiveScalingForecastTimestamps = v.InferOutput<
  typeof PredictiveScalingForecastTimestampsSchema
>

export const PredictiveScalingForecastValuesSchema = v.array(MetricScaleSchema)

export type PredictiveScalingForecastValues = v.InferOutput<
  typeof PredictiveScalingForecastValuesSchema
>

export const LoadForecastSchema = v.pipe(
  v.object({
    Timestamps: v.intersect([
      PredictiveScalingForecastTimestampsSchema,
      v.pipe(v.any(), v.description('The timestamps for the data points, in UTC format.')),
    ]),
    Values: v.intersect([
      PredictiveScalingForecastValuesSchema,
      v.pipe(v.any(), v.description('The values of the data points.')),
    ]),
    MetricSpecification: v.intersect([
      PredictiveScalingMetricSpecificationSchema,
      v.pipe(v.any(), v.description('The metric specification for the load forecast.')),
    ]),
  }),
  v.description(
    'A <code>GetPredictiveScalingForecast</code> call returns the load forecast for a predictive scaling policy. This structure includes the data points for that load forecast, along with the timestamps of those data points and the metric specification. ',
  ),
)

export type LoadForecast = v.InferOutput<typeof LoadForecastSchema>

export const LoadForecastsSchema = v.array(LoadForecastSchema)

export type LoadForecasts = v.InferOutput<typeof LoadForecastsSchema>

export const CapacityForecastSchema = v.pipe(
  v.object({
    Timestamps: v.intersect([
      PredictiveScalingForecastTimestampsSchema,
      v.pipe(v.any(), v.description('The timestamps for the data points, in UTC format.')),
    ]),
    Values: v.intersect([
      PredictiveScalingForecastValuesSchema,
      v.pipe(v.any(), v.description('The values of the data points.')),
    ]),
  }),
  v.description(
    'A <code>GetPredictiveScalingForecast</code> call returns the capacity forecast for a predictive scaling policy. This structure includes the data points for that capacity forecast, along with the timestamps of those data points. ',
  ),
)

export type CapacityForecast = v.InferOutput<typeof CapacityForecastSchema>

export const GetPredictiveScalingForecastAnswerSchema = v.object({
  LoadForecast: v.intersect([
    LoadForecastsSchema,
    v.pipe(v.any(), v.description('The load forecast.')),
  ]),
  CapacityForecast: v.intersect([
    CapacityForecastSchema,
    v.pipe(v.any(), v.description('The capacity forecast.')),
  ]),
  UpdateTime: v.intersect([
    TimestampTypeSchema,
    v.pipe(v.any(), v.description('The time the forecast was made.')),
  ]),
})

export type GetPredictiveScalingForecastAnswer = v.InferOutput<
  typeof GetPredictiveScalingForecastAnswerSchema
>

export const PutLifecycleHookAnswerSchema = v.partial(v.object({}))

export type PutLifecycleHookAnswer = v.InferOutput<typeof PutLifecycleHookAnswerSchema>

export const PolicyARNTypeSchema = v.pipe(
  v.partial(
    v.object({
      PolicyARN: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the policy.')),
      ]),
      Alarms: v.intersect([
        AlarmsSchema,
        v.pipe(
          v.any(),
          v.description('The CloudWatch alarms created for the target tracking scaling policy.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the output of PutScalingPolicy.'),
  v.metadata({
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
  }),
)

export type PolicyARNType = v.InferOutput<typeof PolicyARNTypeSchema>

export const PutWarmPoolAnswerSchema = v.partial(v.object({}))

export type PutWarmPoolAnswer = v.InferOutput<typeof PutWarmPoolAnswerSchema>

export const RecordLifecycleActionHeartbeatAnswerSchema = v.partial(v.object({}))

export type RecordLifecycleActionHeartbeatAnswer = v.InferOutput<
  typeof RecordLifecycleActionHeartbeatAnswerSchema
>

export const RollbackInstanceRefreshAnswerSchema = v.partial(
  v.object({
    InstanceRefreshId: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
        ),
      ),
    ]),
  }),
)

export type RollbackInstanceRefreshAnswer = v.InferOutput<
  typeof RollbackInstanceRefreshAnswerSchema
>

export const IrreversibleInstanceRefreshFaultSchema = v.any()

export type IrreversibleInstanceRefreshFault = v.InferOutput<
  typeof IrreversibleInstanceRefreshFaultSchema
>

export const SetInstanceProtectionAnswerSchema = v.partial(v.object({}))

export type SetInstanceProtectionAnswer = v.InferOutput<typeof SetInstanceProtectionAnswerSchema>

export const StartInstanceRefreshAnswerSchema = v.pipe(
  v.partial(
    v.object({
      InstanceRefreshId: v.intersect([
        XmlStringMaxLen255Schema,
        v.pipe(
          v.any(),
          v.description('A unique ID for tracking the progress of the instance refresh.'),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' }] }),
)

export type StartInstanceRefreshAnswer = v.InferOutput<typeof StartInstanceRefreshAnswerSchema>

export const InstanceRefreshInProgressFaultSchema = v.any()

export type InstanceRefreshInProgressFault = v.InferOutput<
  typeof InstanceRefreshInProgressFaultSchema
>

export const ActivityTypeSchema = v.partial(
  v.object({
    Activity: v.intersect([ActivitySchema, v.pipe(v.any(), v.description('A scaling activity.'))]),
  }),
)

export type ActivityType = v.InferOutput<typeof ActivityTypeSchema>

export const ActivityIdsSchema = v.array(XmlStringSchema)

export type ActivityIds = v.InferOutput<typeof ActivityIdsSchema>

export const InstanceIdsSchema = v.array(XmlStringMaxLen19Schema)

export type InstanceIds = v.InferOutput<typeof InstanceIdsSchema>

export const AttachInstancesQuerySchema = v.object({
  InstanceIds: v.optional(
    v.intersect([
      InstanceIdsSchema,
      v.pipe(
        v.any(),
        v.description('The IDs of the instances. You can specify up to 20 instances.'),
      ),
    ]),
  ),
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
})

export type AttachInstancesQuery = v.InferOutput<typeof AttachInstancesQuerySchema>

export const AttachLoadBalancerTargetGroupsTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  TargetGroupARNs: v.intersect([
    TargetGroupARNsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARNs) of the target groups. You can specify up to 10 target groups. To get the ARN of a target group, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.',
      ),
    ),
  ]),
})

export type AttachLoadBalancerTargetGroupsType = v.InferOutput<
  typeof AttachLoadBalancerTargetGroupsTypeSchema
>

export const AttachLoadBalancersTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  LoadBalancerNames: v.intersect([
    LoadBalancerNamesSchema,
    v.pipe(
      v.any(),
      v.description('The names of the load balancers. You can specify up to 10 load balancers.'),
    ),
  ]),
})

export type AttachLoadBalancersType = v.InferOutput<typeof AttachLoadBalancersTypeSchema>

export const AttachTrafficSourcesTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  TrafficSources: v.intersect([
    TrafficSourcesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
      ),
    ),
  ]),
})

export type AttachTrafficSourcesType = v.InferOutput<typeof AttachTrafficSourcesTypeSchema>

export const AutoScalingGroupNamesSchema = v.array(XmlStringMaxLen255Schema)

export type AutoScalingGroupNames = v.InferOutput<typeof AutoScalingGroupNamesSchema>

export const MaxRecordsSchema = v.pipe(v.number(), v.integer())

export type MaxRecords = v.InferOutput<typeof MaxRecordsSchema>

export const FiltersSchema = v.array(FilterSchema)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const AutoScalingGroupNamesTypeSchema = v.partial(
  v.object({
    AutoScalingGroupNames: v.intersect([
      AutoScalingGroupNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The names of the Auto Scaling groups. By default, you can only specify up to 50 names. You can optionally increase this limit using the <code>MaxRecords</code> property.</p> <p>If you omit this property, all Auto Scaling groups are described.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description('One or more filters to limit the results based on specific tags. '),
      ),
    ]),
  }),
)

export type AutoScalingGroupNamesType = v.InferOutput<typeof AutoScalingGroupNamesTypeSchema>

export const ScheduledActionNamesSchema = v.array(XmlStringMaxLen255Schema)

export type ScheduledActionNames = v.InferOutput<typeof ScheduledActionNamesSchema>

export const BatchDeleteScheduledActionTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ScheduledActionNames: v.intersect([
    ScheduledActionNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The names of the scheduled actions to delete. The maximum number allowed is 50. ',
      ),
    ),
  ]),
})

export type BatchDeleteScheduledActionType = v.InferOutput<
  typeof BatchDeleteScheduledActionTypeSchema
>

export const ScheduledUpdateGroupActionRequestsSchema = v.array(
  ScheduledUpdateGroupActionRequestSchema,
)

export type ScheduledUpdateGroupActionRequests = v.InferOutput<
  typeof ScheduledUpdateGroupActionRequestsSchema
>

export const BatchPutScheduledUpdateGroupActionTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ScheduledUpdateGroupActions: v.intersect([
    ScheduledUpdateGroupActionRequestsSchema,
    v.pipe(
      v.any(),
      v.description('One or more scheduled actions. The maximum number allowed is 50.'),
    ),
  ]),
})

export type BatchPutScheduledUpdateGroupActionType = v.InferOutput<
  typeof BatchPutScheduledUpdateGroupActionTypeSchema
>

export const CancelInstanceRefreshTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
})

export type CancelInstanceRefreshType = v.InferOutput<typeof CancelInstanceRefreshTypeSchema>

export const LifecycleActionTokenSchema = v.pipe(v.string(), v.codePoints(36))

export type LifecycleActionToken = v.InferOutput<typeof LifecycleActionTokenSchema>

export const CompleteLifecycleActionTypeSchema = v.object({
  LifecycleHookName: v.intersect([
    AsciiStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the lifecycle hook.')),
  ]),
  AutoScalingGroupName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  LifecycleActionToken: v.optional(
    v.intersect([
      LifecycleActionTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A universally unique identifier (UUID) that identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target you specified when you created the lifecycle hook.',
        ),
      ),
    ]),
  ),
  LifecycleActionResult: v.intersect([
    LifecycleActionResultSchema,
    v.pipe(
      v.any(),
      v.description(
        'The action for the group to take. You can specify either <code>CONTINUE</code> or <code>ABANDON</code>.',
      ),
    ),
  ]),
  InstanceId: v.optional(
    v.intersect([
      XmlStringMaxLen19Schema,
      v.pipe(v.any(), v.description('The ID of the instance.')),
    ]),
  ),
})

export type CompleteLifecycleActionType = v.InferOutput<typeof CompleteLifecycleActionTypeSchema>

export const LifecycleHookSpecificationsSchema = v.array(LifecycleHookSpecificationSchema)

export type LifecycleHookSpecifications = v.InferOutput<typeof LifecycleHookSpecificationsSchema>

export const TagsSchema = v.array(TagSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateAutoScalingGroupTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the Auto Scaling group. This name must be unique per Region per account.</p> <p>The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use a colon (:) in the name.</p> </note>',
      ),
    ),
  ]),
  LaunchConfigurationName: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the launch configuration to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p>',
        ),
      ),
    ]),
  ),
  LaunchTemplate: v.optional(
    v.intersect([
      LaunchTemplateSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information used to specify the launch template and version to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p> <note> <p>The launch template that is specified must be configured for use with an Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a launch template for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  MixedInstancesPolicy: v.optional(
    v.intersect([
      MixedInstancesPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  InstanceId: v.optional(
    v.intersect([
      XmlStringMaxLen19Schema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the instance used to base the launch configuration on. If specified, Amazon EC2 Auto Scaling uses the configuration values from the specified instance to create a new launch configuration. To get the instance ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> API operation. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html">Creating an Auto Scaling group using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  MinSize: v.intersect([
    AutoScalingGroupMinSizeSchema,
    v.pipe(v.any(), v.description('The minimum size of the group.')),
  ]),
  MaxSize: v.intersect([
    AutoScalingGroupMaxSizeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The maximum size of the group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
      ),
    ),
  ]),
  DesiredCapacity: v.optional(
    v.intersect([
      AutoScalingGroupDesiredCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The desired capacity is the initial capacity of the Auto Scaling group at the time of its creation and the capacity it attempts to maintain. It can scale beyond this capacity if you configure auto scaling. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group. If you do not specify a desired capacity, the default is the minimum size of the group.',
        ),
      ),
    ]),
  ),
  DefaultCooldown: v.optional(
    v.intersect([
      CooldownSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>300</code> seconds</p>',
        ),
      ),
    ]),
  ),
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZonesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Availability Zones where instances in the Auto Scaling group can be created. Used for launching into the default VPC subnet in each Availability Zone when not using the <code>VPCZoneIdentifier</code> property, or for attaching a network interface when an existing network interface ID is specified in a launch template.',
        ),
      ),
    ]),
  ),
  LoadBalancerNames: v.optional(
    v.intersect([
      LoadBalancerNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load Balancers, Network Load Balancers, and Gateway Load Balancers, specify the <code>TargetGroupARNs</code> property instead.',
        ),
      ),
    ]),
  ),
  TargetGroupARNs: v.optional(
    v.intersect([
      TargetGroupARNsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with the Auto Scaling group. Instances are registered as targets with the target groups. The target groups receive incoming traffic and route requests to one or more registered targets. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html">Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  HealthCheckType: v.optional(
    v.intersect([
      XmlStringMaxLen32Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
        ),
      ),
    ]),
  ),
  HealthCheckGracePeriod: v.optional(
    v.intersect([
      HealthCheckGracePeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>0</code> seconds</p>',
        ),
      ),
    ]),
  ),
  PlacementGroup: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
        ),
      ),
    ]),
  ),
  VPCZoneIdentifier: v.optional(
    v.intersect([
      XmlStringMaxLen2047Schema,
      v.pipe(
        v.any(),
        v.description(
          'A comma-separated list of subnet IDs for a virtual private cloud (VPC) where instances in the Auto Scaling group can be created. If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
        ),
      ),
    ]),
  ),
  TerminationPolicies: v.optional(
    v.intersect([
      TerminationPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A policy or a list of policies that are used to select the instance to terminate. These policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
        ),
      ),
    ]),
  ),
  NewInstancesProtectedFromScaleIn: v.optional(
    v.intersect([
      InstanceProtectedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  CapacityRebalance: v.optional(
    v.intersect([
      CapacityRebalanceEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled. When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of interruption. After launching a new instance, it then terminates an old instance. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  LifecycleHookSpecificationList: v.optional(
    v.intersect([
      LifecycleHookSpecificationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more lifecycle hooks to add to the Auto Scaling group before instances are launched.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more tags. You can tag your Auto Scaling group and propagate the tags to the Amazon EC2 instances it launches. Tags are not propagated to Amazon EBS volumes. To add tags to Amazon EBS volumes, specify the tags in a launch template but use caution. If the launch template specifies an instance tag with a key that is also specified for the Auto Scaling group, Amazon EC2 Auto Scaling overrides the value of that instance tag with the value specified by the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  ServiceLinkedRoleARN: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services service on your behalf. By default, Amazon EC2 Auto Scaling uses a service-linked role named <code>AWSServiceRoleForAutoScaling</code>, which it creates if it does not exist. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  MaxInstanceLifetime: v.optional(
    v.intersect([
      MaxInstanceLifetimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  Context: v.optional(v.intersect([ContextSchema, v.pipe(v.any(), v.description('Reserved.'))])),
  DesiredCapacityType: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
        ),
      ),
    ]),
  ),
  DefaultInstanceWarmup: v.optional(
    v.intersect([
      DefaultInstanceWarmupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important> <p>Default: None </p>',
        ),
      ),
    ]),
  ),
  TrafficSources: v.optional(
    v.intersect([
      TrafficSourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of traffic sources to attach to this Auto Scaling group. You can use any of the following as traffic sources for an Auto Scaling group: Classic Load Balancer, Application Load Balancer, Gateway Load Balancer, Network Load Balancer, and VPC Lattice.',
        ),
      ),
    ]),
  ),
})

export type CreateAutoScalingGroupType = v.InferOutput<typeof CreateAutoScalingGroupTypeSchema>

export const CreateLaunchConfigurationTypeSchema = v.object({
  LaunchConfigurationName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the launch configuration. This name must be unique per Region per account.',
      ),
    ),
  ]),
  ImageId: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the Amazon Machine Image (AMI) that was assigned during registration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>ImageId</code> is not required.</p>',
        ),
      ),
    ]),
  ),
  KeyName: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the key pair. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        ),
      ),
    ]),
  ),
  SecurityGroups: v.optional(
    v.intersect([
      SecurityGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains the security group IDs to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Control traffic to resources using security groups</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
        ),
      ),
    ]),
  ),
  ClassicLinkVPCId: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('Available for backward compatibility.')),
    ]),
  ),
  ClassicLinkVPCSecurityGroups: v.optional(
    v.intersect([
      ClassicLinkVPCSecurityGroupsSchema,
      v.pipe(v.any(), v.description('Available for backward compatibility.')),
    ]),
  ),
  UserData: v.optional(
    v.intersect([
      XmlStringUserDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
        ),
      ),
    ]),
  ),
  InstanceId: v.optional(
    v.intersect([
      XmlStringMaxLen19Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the instance to use to create the launch configuration. The new launch configuration derives attributes from the instance, except for the block device mapping.</p> <p>To create a launch configuration with a block device mapping or override any other instance attributes, specify them as part of the same request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-lc-with-instanceID.html">Creating a launch configuration using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  InstanceType: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the instance type of the EC2 instance. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>InstanceType</code> is not required.</p>',
        ),
      ),
    ]),
  ),
  KernelId: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the kernel associated with the AMI.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  RamdiskId: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the RAM disk to select.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  BlockDeviceMappings: v.optional(
    v.intersect([
      BlockDeviceMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block device mappings</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        ),
      ),
    ]),
  ),
  InstanceMonitoring: v.optional(
    v.intersect([
      InstanceMonitoringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>The default value is <code>true</code> (enabled).</p> <important> <p>When detailed monitoring is enabled, Amazon CloudWatch generates metrics every minute and your account is charged a fee. When you disable detailed monitoring, CloudWatch generates metrics every 5 minutes. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </important>',
        ),
      ),
    ]),
  ),
  SpotPrice: v.optional(
    v.intersect([
      SpotPriceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-template-spot-instances.html">Request Spot Instances for fault-tolerant and flexible applications</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid Range: Minimum value of 0.001</p> <note> <p>When you change your maximum price by creating a new launch configuration, running instances will continue to run as long as the maximum price for those running instances is higher than the current Spot price.</p> </note>',
        ),
      ),
    ]),
  ),
  IamInstanceProfile: v.optional(
    v.intersect([
      XmlStringMaxLen1600Schema,
      v.pipe(
        v.any(),
        v.description(
          'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  EbsOptimized: v.optional(
    v.intersect([
      EbsOptimizedSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). The optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal I/O performance. This optimization is not available with all instance types. Additional fees are incurred when you enable EBS optimization for an instance type that is not EBS-optimized by default. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>The default value is <code>false</code>.</p>',
        ),
      ),
    ]),
  ),
  AssociatePublicIpAddress: v.optional(
    v.intersect([
      AssociatePublicIpAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet.</p> <p>If you specify <code>true</code>, each instance in the Auto Scaling group receives a unique public IPv4 address. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify this property, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p>',
        ),
      ),
    ]),
  ),
  PlacementTenancy: v.optional(
    v.intersect([
      XmlStringMaxLen64Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC. To launch dedicated instances into a shared tenancy VPC (a VPC with the instance placement tenancy attribute set to <code>default</code>), you must set the value of this property to <code>dedicated</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify <code>PlacementTenancy</code>, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p> <p>Valid values: <code>default</code> | <code>dedicated</code> </p>',
        ),
      ),
    ]),
  ),
  MetadataOptions: v.optional(
    v.intersect([
      InstanceMetadataOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateLaunchConfigurationType = v.InferOutput<
  typeof CreateLaunchConfigurationTypeSchema
>

export const CreateOrUpdateTagsTypeSchema = v.object({
  Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
})

export type CreateOrUpdateTagsType = v.InferOutput<typeof CreateOrUpdateTagsTypeSchema>

export const ForceDeleteSchema = v.boolean()

export type ForceDelete = v.InferOutput<typeof ForceDeleteSchema>

export const DeleteAutoScalingGroupTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ForceDelete: v.optional(
    v.intersect([
      ForceDeleteSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that the group is to be deleted along with all instances associated with the group, without waiting for all instances to be terminated. This action also deletes any outstanding lifecycle actions associated with the group.',
        ),
      ),
    ]),
  ),
})

export type DeleteAutoScalingGroupType = v.InferOutput<typeof DeleteAutoScalingGroupTypeSchema>

export const DeleteLifecycleHookTypeSchema = v.object({
  LifecycleHookName: v.intersect([
    AsciiStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the lifecycle hook.')),
  ]),
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
})

export type DeleteLifecycleHookType = v.InferOutput<typeof DeleteLifecycleHookTypeSchema>

export const DeleteNotificationConfigurationTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  TopicARN: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Amazon SNS topic.')),
  ]),
})

export type DeleteNotificationConfigurationType = v.InferOutput<
  typeof DeleteNotificationConfigurationTypeSchema
>

export const DeletePolicyTypeSchema = v.object({
  AutoScalingGroupName: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
  ),
  PolicyName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name or Amazon Resource Name (ARN) of the policy.')),
  ]),
})

export type DeletePolicyType = v.InferOutput<typeof DeletePolicyTypeSchema>

export const DeleteScheduledActionTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ScheduledActionName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the action to delete.')),
  ]),
})

export type DeleteScheduledActionType = v.InferOutput<typeof DeleteScheduledActionTypeSchema>

export const DeleteTagsTypeSchema = v.object({
  Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
})

export type DeleteTagsType = v.InferOutput<typeof DeleteTagsTypeSchema>

export const DeleteWarmPoolTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ForceDelete: v.optional(
    v.intersect([
      ForceDeleteSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that the warm pool is to be deleted along with all of its associated instances, without waiting for all instances to be terminated. This parameter also deletes any outstanding lifecycle actions associated with the warm pool instances.',
        ),
      ),
    ]),
  ),
})

export type DeleteWarmPoolType = v.InferOutput<typeof DeleteWarmPoolTypeSchema>

export const DescribeAutoScalingInstancesTypeSchema = v.partial(
  v.object({
    InstanceIds: v.intersect([
      InstanceIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IDs of the instances. If you omit this property, all Auto Scaling instances are described. If you specify an ID that does not exist, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>50</code>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeAutoScalingInstancesType = v.InferOutput<
  typeof DescribeAutoScalingInstancesTypeSchema
>

export const InstanceRefreshIdsSchema = v.array(XmlStringMaxLen255Schema)

export type InstanceRefreshIds = v.InferOutput<typeof InstanceRefreshIdsSchema>

export const DescribeInstanceRefreshesTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  InstanceRefreshIds: v.optional(
    v.intersect([
      InstanceRefreshIdsSchema,
      v.pipe(v.any(), v.description('One or more instance refresh IDs.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeInstanceRefreshesType = v.InferOutput<
  typeof DescribeInstanceRefreshesTypeSchema
>

export const LifecycleHookNamesSchema = v.pipe(v.array(AsciiStringMaxLen255Schema), v.maxLength(50))

export type LifecycleHookNames = v.InferOutput<typeof LifecycleHookNamesSchema>

export const DescribeLifecycleHooksTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  LifecycleHookNames: v.optional(
    v.intersect([
      LifecycleHookNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of one or more lifecycle hooks. If you omit this property, all lifecycle hooks are described.',
        ),
      ),
    ]),
  ),
})

export type DescribeLifecycleHooksType = v.InferOutput<typeof DescribeLifecycleHooksTypeSchema>

export const DescribeLoadBalancerTargetGroupsRequestSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeLoadBalancerTargetGroupsRequest = v.InferOutput<
  typeof DescribeLoadBalancerTargetGroupsRequestSchema
>

export const DescribeLoadBalancersRequestSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeLoadBalancersRequest = v.InferOutput<typeof DescribeLoadBalancersRequestSchema>

export const DescribeNotificationConfigurationsTypeSchema = v.partial(
  v.object({
    AutoScalingGroupNames: v.intersect([
      AutoScalingGroupNamesSchema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeNotificationConfigurationsType = v.InferOutput<
  typeof DescribeNotificationConfigurationsTypeSchema
>

export const PolicyNamesSchema = v.array(ResourceNameSchema)

export type PolicyNames = v.InferOutput<typeof PolicyNamesSchema>

export const PolicyTypesSchema = v.array(XmlStringMaxLen64Schema)

export type PolicyTypes = v.InferOutput<typeof PolicyTypesSchema>

export const DescribePoliciesTypeSchema = v.partial(
  v.object({
    AutoScalingGroupName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
    PolicyNames: v.intersect([
      PolicyNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The names of one or more policies. If you omit this property, all policies are described. If a group name is provided, the results are limited to that group. If you specify an unknown policy name, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
        ),
      ),
    ]),
    PolicyTypes: v.intersect([
      PolicyTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more policy types. The valid values are <code>SimpleScaling</code>, <code>StepScaling</code>, <code>TargetTrackingScaling</code>, and <code>PredictiveScaling</code>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to be returned with each call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribePoliciesType = v.InferOutput<typeof DescribePoliciesTypeSchema>

export const IncludeDeletedGroupsSchema = v.boolean()

export type IncludeDeletedGroups = v.InferOutput<typeof IncludeDeletedGroupsSchema>

export const DescribeScalingActivitiesTypeSchema = v.partial(
  v.object({
    ActivityIds: v.intersect([
      ActivityIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The activity IDs of the desired scaling activities. If you omit this property, all activities for the past six weeks are described. If unknown activities are requested, they are ignored with no error. If you specify an Auto Scaling group, the results are limited to that group.</p> <p>Array Members: Maximum number of 50 IDs.</p>',
        ),
      ),
    ]),
    AutoScalingGroupName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
    IncludeDeletedGroups: v.intersect([
      IncludeDeletedGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to include scaling activity from deleted Auto Scaling groups.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  }),
)

export type DescribeScalingActivitiesType = v.InferOutput<
  typeof DescribeScalingActivitiesTypeSchema
>

export const DescribeScheduledActionsTypeSchema = v.partial(
  v.object({
    AutoScalingGroupName: v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
    ScheduledActionNames: v.intersect([
      ScheduledActionNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The names of one or more scheduled actions. If you omit this property, all scheduled actions are described. If you specify an unknown scheduled action, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 actions.</p>',
        ),
      ),
    ]),
    StartTime: v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The earliest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
        ),
      ),
    ]),
    EndTime: v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The latest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeScheduledActionsType = v.InferOutput<typeof DescribeScheduledActionsTypeSchema>

export const DescribeTagsTypeSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more filters to scope the tags to return. The maximum number of filters per filter type (for example, <code>auto-scaling-group</code>) is 1000.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeTagsType = v.InferOutput<typeof DescribeTagsTypeSchema>

export const DescribeTrafficSourcesRequestSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  TrafficSourceType: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The traffic source type that you want to describe.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if the traffic source is a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if the traffic source is a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer.</p> </li> <li> <p> <code>vpc-lattice</code> if the traffic source is VPC Lattice.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The maximum value is <code>50</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeTrafficSourcesRequest = v.InferOutput<
  typeof DescribeTrafficSourcesRequestSchema
>

export const DescribeWarmPoolTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  MaxRecords: v.optional(
    v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of instances to return with this call. The maximum value is <code>50</code>.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of instances to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
  ),
})

export type DescribeWarmPoolType = v.InferOutput<typeof DescribeWarmPoolTypeSchema>

export const ShouldDecrementDesiredCapacitySchema = v.boolean()

export type ShouldDecrementDesiredCapacity = v.InferOutput<
  typeof ShouldDecrementDesiredCapacitySchema
>

export const DetachInstancesQuerySchema = v.object({
  InstanceIds: v.optional(
    v.intersect([
      InstanceIdsSchema,
      v.pipe(
        v.any(),
        v.description('The IDs of the instances. You can specify up to 20 instances.'),
      ),
    ]),
  ),
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ShouldDecrementDesiredCapacity: v.intersect([
    ShouldDecrementDesiredCapacitySchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether the Auto Scaling group decrements the desired capacity value by the number of instances detached.',
      ),
    ),
  ]),
})

export type DetachInstancesQuery = v.InferOutput<typeof DetachInstancesQuerySchema>

export const DetachLoadBalancerTargetGroupsTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  TargetGroupARNs: v.intersect([
    TargetGroupARNsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARN) of the target groups. You can specify up to 10 target groups.',
      ),
    ),
  ]),
})

export type DetachLoadBalancerTargetGroupsType = v.InferOutput<
  typeof DetachLoadBalancerTargetGroupsTypeSchema
>

export const DetachLoadBalancersTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  LoadBalancerNames: v.intersect([
    LoadBalancerNamesSchema,
    v.pipe(
      v.any(),
      v.description('The names of the load balancers. You can specify up to 10 load balancers.'),
    ),
  ]),
})

export type DetachLoadBalancersType = v.InferOutput<typeof DetachLoadBalancersTypeSchema>

export const DetachTrafficSourcesTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  TrafficSources: v.intersect([
    TrafficSourcesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
      ),
    ),
  ]),
})

export type DetachTrafficSourcesType = v.InferOutput<typeof DetachTrafficSourcesTypeSchema>

export const MetricsSchema = v.array(XmlStringMaxLen255Schema)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const DisableMetricsCollectionQuerySchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  Metrics: v.optional(
    v.intersect([
      MetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Identifies the metrics to disable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you omit this property, all metrics are disabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type DisableMetricsCollectionQuery = v.InferOutput<
  typeof DisableMetricsCollectionQuerySchema
>

export const EnableMetricsCollectionQuerySchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  Metrics: v.optional(
    v.intersect([
      MetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Identifies the metrics to enable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you specify <code>Granularity</code> and don\'t specify any metrics, all metrics are enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Granularity: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(
      v.any(),
      v.description(
        'The frequency at which Amazon EC2 Auto Scaling sends aggregated data to CloudWatch. The only valid value is <code>1Minute</code>.',
      ),
    ),
  ]),
})

export type EnableMetricsCollectionQuery = v.InferOutput<typeof EnableMetricsCollectionQuerySchema>

export const EnterStandbyQuerySchema = v.object({
  InstanceIds: v.optional(
    v.intersect([
      InstanceIdsSchema,
      v.pipe(
        v.any(),
        v.description('The IDs of the instances. You can specify up to 20 instances.'),
      ),
    ]),
  ),
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ShouldDecrementDesiredCapacity: v.intersect([
    ShouldDecrementDesiredCapacitySchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether to decrement the desired capacity of the Auto Scaling group by the number of instances moved to <code>Standby</code> mode.',
      ),
    ),
  ]),
})

export type EnterStandbyQuery = v.InferOutput<typeof EnterStandbyQuerySchema>

export const HonorCooldownSchema = v.boolean()

export type HonorCooldown = v.InferOutput<typeof HonorCooldownSchema>

export const ExecutePolicyTypeSchema = v.object({
  AutoScalingGroupName: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
    ]),
  ),
  PolicyName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name or ARN of the policy.')),
  ]),
  HonorCooldown: v.optional(
    v.intersect([
      HonorCooldownSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before executing the policy.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  MetricValue: v.optional(
    v.intersect([
      MetricScaleSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The metric value to compare to <code>BreachThreshold</code>. This enables you to execute a policy of type <code>StepScaling</code> and determine which step adjustment to use. For example, if the breach threshold is 50 and you want to use a step adjustment with a lower bound of 0 and an upper bound of 10, you can set the metric value to 59.</p> <p>If you specify a metric value that doesn't correspond to a step adjustment for the policy, the call returns an error.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>",
        ),
      ),
    ]),
  ),
  BreachThreshold: v.optional(
    v.intersect([
      MetricScaleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The breach threshold for the alarm.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>',
        ),
      ),
    ]),
  ),
})

export type ExecutePolicyType = v.InferOutput<typeof ExecutePolicyTypeSchema>

export const ExitStandbyQuerySchema = v.object({
  InstanceIds: v.optional(
    v.intersect([
      InstanceIdsSchema,
      v.pipe(
        v.any(),
        v.description('The IDs of the instances. You can specify up to 20 instances.'),
      ),
    ]),
  ),
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
})

export type ExitStandbyQuery = v.InferOutput<typeof ExitStandbyQuerySchema>

export const GetPredictiveScalingForecastTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  PolicyName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the policy.')),
  ]),
  StartTime: v.intersect([
    TimestampTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The inclusive start time of the time range for the forecast data to get. At most, the date and time can be one year before the current date and time.',
      ),
    ),
  ]),
  EndTime: v.intersect([
    TimestampTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is 30 days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. Amazon EC2 Auto Scaling only issues forecasts for periods of two days in advance.</p>',
      ),
    ),
  ]),
})

export type GetPredictiveScalingForecastType = v.InferOutput<
  typeof GetPredictiveScalingForecastTypeSchema
>

export const LaunchConfigurationNameTypeSchema = v.object({
  LaunchConfigurationName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the launch configuration.')),
  ]),
})

export type LaunchConfigurationNameType = v.InferOutput<typeof LaunchConfigurationNameTypeSchema>

export const LaunchConfigurationNamesSchema = v.array(XmlStringMaxLen255Schema)

export type LaunchConfigurationNames = v.InferOutput<typeof LaunchConfigurationNamesSchema>

export const LaunchConfigurationNamesTypeSchema = v.partial(
  v.object({
    LaunchConfigurationNames: v.intersect([
      LaunchConfigurationNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The launch configuration names. If you omit this property, all launch configurations are described.</p> <p>Array Members: Maximum number of 50 items.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      XmlStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of items to return. (You received this token from a previous call.)',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        ),
      ),
    ]),
  }),
)

export type LaunchConfigurationNamesType = v.InferOutput<typeof LaunchConfigurationNamesTypeSchema>

export const ProcessNamesSchema = v.array(XmlStringMaxLen255Schema)

export type ProcessNames = v.InferOutput<typeof ProcessNamesSchema>

export const ProtectedFromScaleInSchema = v.boolean()

export type ProtectedFromScaleIn = v.InferOutput<typeof ProtectedFromScaleInSchema>

export const PutLifecycleHookTypeSchema = v.object({
  LifecycleHookName: v.intersect([
    AsciiStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the lifecycle hook.')),
  ]),
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  LifecycleTransition: v.optional(
    v.intersect([
      LifecycleTransitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul> <p>Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
        ),
      ),
    ]),
  ),
  RoleARN: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue. Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
        ),
      ),
    ]),
  ),
  NotificationTargetARN: v.optional(
    v.intersect([
      NotificationTargetResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to notify you when an instance is in a wait state for the lifecycle hook. You can specify either an Amazon SNS topic or an Amazon SQS queue.</p> <p>If you specify an empty string, this overrides the current ARN.</p> <p>This operation uses the JSON format when sending notifications to an Amazon SQS queue, and an email key-value pair format when sending notifications to an Amazon SNS topic.</p> <p>When you specify a notification target, Amazon EC2 Auto Scaling sends it a test message. Test messages contain the following additional key-value pair: <code>"Event": "autoscaling:TEST_NOTIFICATION"</code>.</p>',
        ),
      ),
    ]),
  ),
  NotificationMetadata: v.optional(
    v.intersect([
      XmlStringMaxLen1023Schema,
      v.pipe(
        v.any(),
        v.description(
          'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
        ),
      ),
    ]),
  ),
  HeartbeatTimeout: v.optional(
    v.intersect([
      HeartbeatTimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
        ),
      ),
    ]),
  ),
  DefaultResult: v.optional(
    v.intersect([
      LifecycleActionResultSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
        ),
      ),
    ]),
  ),
})

export type PutLifecycleHookType = v.InferOutput<typeof PutLifecycleHookTypeSchema>

export const PutNotificationConfigurationTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  TopicARN: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Amazon SNS topic.')),
  ]),
  NotificationTypes: v.intersect([
    AutoScalingNotificationTypesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of event that causes the notification to be sent. To query the notification types supported by Amazon EC2 Auto Scaling, call the <a>DescribeAutoScalingNotificationTypes</a> API.',
      ),
    ),
  ]),
})

export type PutNotificationConfigurationType = v.InferOutput<
  typeof PutNotificationConfigurationTypeSchema
>

export const PutScalingPolicyTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  PolicyName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the policy.')),
  ]),
  PolicyType: v.optional(
    v.intersect([
      XmlStringMaxLen64Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  AdjustmentType: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.</p> <p>Required if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  MinAdjustmentStep: v.optional(
    v.intersect([
      MinAdjustmentStepSchema,
      v.pipe(
        v.any(),
        v.description(
          'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
        ),
      ),
    ]),
  ),
  MinAdjustmentMagnitude: v.optional(
    v.intersect([
      MinAdjustmentMagnitudeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. For example, suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent and you specify a <code>MinAdjustmentMagnitude</code> of 2. If the group has 4 instances and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a <code>MinAdjustmentMagnitude</code> of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances.</p> <p>Valid only if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Some Auto Scaling groups use instance weights. In this case, set the <code>MinAdjustmentMagnitude</code> to a value that is at least as large as your largest instance weight.</p> </note>',
        ),
      ),
    ]),
  ),
  ScalingAdjustment: v.optional(
    v.intersect([
      PolicyIncrementSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.</p> <p>Required if the policy type is <code>SimpleScaling</code>. (Not used with any other policy type.) </p>',
        ),
      ),
    ]),
  ),
  Cooldown: v.optional(
    v.intersect([
      CooldownSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A cooldown period, in seconds, that applies to a specific simple scaling policy. When a cooldown period is specified here, it overrides the default cooldown.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: None</p>',
        ),
      ),
    ]),
  ),
  MetricAggregationType: v.optional(
    v.intersect([
      XmlStringMaxLen32Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>. If the aggregation type is null, the value is treated as <code>Average</code>.</p> <p>Valid only if the policy type is <code>StepScaling</code>.</p>',
        ),
      ),
    ]),
  ),
  StepAdjustments: v.optional(
    v.intersect([
      StepAdjustmentsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A set of adjustments that enable you to scale based on the size of the alarm breach.</p> <p>Required if the policy type is <code>StepScaling</code>. (Not used with any other policy type.) </p>',
        ),
      ),
    ]),
  ),
  EstimatedInstanceWarmup: v.optional(
    v.intersect([
      EstimatedInstanceWarmupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <i>Not needed if the default instance warmup is defined for the group.</i> </p> <p>The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This warm-up period applies to instances launched due to a specific target tracking or step scaling policy. When a warm-up period is specified here, it overrides the default instance warmup.</p> <p>Valid only if the policy type is <code>TargetTrackingScaling</code> or <code>StepScaling</code>.</p> <note> <p>The default is to use the value for the default instance warmup defined for the group. If default instance warmup is null, then <code>EstimatedInstanceWarmup</code> falls back to the value of default cooldown.</p> </note>',
        ),
      ),
    ]),
  ),
  TargetTrackingConfiguration: v.optional(
    v.intersect([
      TargetTrackingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A target tracking scaling policy. Provides support for predefined or custom metrics.</p> <p>The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> </p> </li> <li> <p> <code>ASGAverageNetworkIn</code> </p> </li> <li> <p> <code>ASGAverageNetworkOut</code> </p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> </p> </li> </ul> <p>If you specify <code>ALBRequestCountPerTarget</code> for the metric, you must specify the <code>ResourceLabel</code> property with the <code>PredefinedMetricSpecification</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_TargetTrackingConfiguration.html">TargetTrackingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>TargetTrackingScaling</code>.</p>',
        ),
      ),
    ]),
  ),
  Enabled: v.optional(
    v.intersect([
      ScalingPolicyEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the scaling policy is enabled or disabled. The default is enabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enable-disable-scaling-policy.html">Disabling a scaling policy for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  PredictiveScalingConfiguration: v.optional(
    v.intersect([
      PredictiveScalingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A predictive scaling policy. Provides support for predefined and custom metrics.</p> <p>Predefined metrics include CPU utilization, network in/out, and the Application Load Balancer request count.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_PredictiveScalingConfiguration.html">PredictiveScalingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>PredictiveScaling</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type PutScalingPolicyType = v.InferOutput<typeof PutScalingPolicyTypeSchema>

export const PutScheduledUpdateGroupActionTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ScheduledActionName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of this scaling action.')),
  ]),
  Time: v.optional(
    v.intersect([
      TimestampTypeSchema,
      v.pipe(v.any(), v.description('This property is no longer used.')),
    ]),
  ),
  StartTime: v.optional(
    v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time for this action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2021-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p>',
        ),
      ),
    ]),
  ),
  EndTime: v.optional(
    v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time for the recurring schedule to end, in UTC. For example, <code>"2021-06-01T00:00:00Z"</code>.',
        ),
      ),
    ]),
  ),
  Recurrence: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The recurring schedule for this action. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
        ),
      ),
    ]),
  ),
  MinSize: v.optional(
    v.intersect([
      AutoScalingGroupMinSizeSchema,
      v.pipe(v.any(), v.description('The minimum size of the Auto Scaling group.')),
    ]),
  ),
  MaxSize: v.optional(
    v.intersect([
      AutoScalingGroupMaxSizeSchema,
      v.pipe(v.any(), v.description('The maximum size of the Auto Scaling group.')),
    ]),
  ),
  DesiredCapacity: v.optional(
    v.intersect([
      AutoScalingGroupDesiredCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain. It can scale beyond this capacity if you add more scaling conditions. </p> <note> <p>You must specify at least one of the following properties: <code>MaxSize</code>, <code>MinSize</code>, or <code>DesiredCapacity</code>. </p> </note>',
        ),
      ),
    ]),
  ),
  TimeZone: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
        ),
      ),
    ]),
  ),
})

export type PutScheduledUpdateGroupActionType = v.InferOutput<
  typeof PutScheduledUpdateGroupActionTypeSchema
>

export const PutWarmPoolTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  MaxGroupPreparedCapacity: v.optional(
    v.intersect([
      MaxGroupPreparedCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group. This is an optional property. Specify it only if you do not want the warm pool size to be determined by the difference between the group's maximum capacity and its desired capacity. </p> <important> <p>If a value for <code>MaxGroupPreparedCapacity</code> is not specified, Amazon EC2 Auto Scaling launches and maintains the difference between the group's maximum capacity and its desired capacity. If you specify a value for <code>MaxGroupPreparedCapacity</code>, Amazon EC2 Auto Scaling uses the difference between the <code>MaxGroupPreparedCapacity</code> and the desired capacity instead. </p> <p>The size of the warm pool is dynamic. Only when <code>MaxGroupPreparedCapacity</code> and <code>MinSize</code> are set to the same value does the warm pool have an absolute size.</p> </important> <p>If the desired capacity of the Auto Scaling group is higher than the <code>MaxGroupPreparedCapacity</code>, the capacity of the warm pool is 0, unless you specify a value for <code>MinSize</code>. To remove a value that you previously set, include the property but specify -1 for the value. </p>",
        ),
      ),
    ]),
  ),
  MinSize: v.optional(
    v.intersect([
      WarmPoolMinSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the minimum number of instances to maintain in the warm pool. This helps you to ensure that there is always a certain number of warmed instances available to handle traffic spikes. Defaults to 0 if not specified.',
        ),
      ),
    ]),
  ),
  PoolState: v.optional(
    v.intersect([
      WarmPoolStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the instance state to transition to after the lifecycle actions are complete. Default is <code>Stopped</code>.',
        ),
      ),
    ]),
  ),
  InstanceReusePolicy: v.optional(
    v.intersect([
      InstanceReusePolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether instances in the Auto Scaling group can be returned to the warm pool on scale in. The default is to terminate instances in the Auto Scaling group when the group scales in.',
        ),
      ),
    ]),
  ),
})

export type PutWarmPoolType = v.InferOutput<typeof PutWarmPoolTypeSchema>

export const RecordLifecycleActionHeartbeatTypeSchema = v.object({
  LifecycleHookName: v.intersect([
    AsciiStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the lifecycle hook.')),
  ]),
  AutoScalingGroupName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  LifecycleActionToken: v.optional(
    v.intersect([
      LifecycleActionTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that uniquely identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target that you specified when you created the lifecycle hook.',
        ),
      ),
    ]),
  ),
  InstanceId: v.optional(
    v.intersect([
      XmlStringMaxLen19Schema,
      v.pipe(v.any(), v.description('The ID of the instance.')),
    ]),
  ),
})

export type RecordLifecycleActionHeartbeatType = v.InferOutput<
  typeof RecordLifecycleActionHeartbeatTypeSchema
>

export const RefreshStrategySchema = v.literal('Rolling')

export type RefreshStrategy = v.InferOutput<typeof RefreshStrategySchema>

export const RollbackInstanceRefreshTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
})

export type RollbackInstanceRefreshType = v.InferOutput<typeof RollbackInstanceRefreshTypeSchema>

export const ScalingProcessQuerySchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ScalingProcesses: v.optional(
    v.intersect([
      ProcessNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul> <p>If you omit this property, all processes are specified.</p>',
        ),
      ),
    ]),
  ),
})

export type ScalingProcessQuery = v.InferOutput<typeof ScalingProcessQuerySchema>

export const SetDesiredCapacityTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  DesiredCapacity: v.intersect([
    AutoScalingGroupDesiredCapacitySchema,
    v.pipe(
      v.any(),
      v.description(
        'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain.',
      ),
    ),
  ]),
  HonorCooldown: v.optional(
    v.intersect([
      HonorCooldownSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before initiating a scaling activity to set your Auto Scaling group to its new capacity. By default, Amazon EC2 Auto Scaling does not honor the cooldown period during manual scaling activities.',
        ),
      ),
    ]),
  ),
})

export type SetDesiredCapacityType = v.InferOutput<typeof SetDesiredCapacityTypeSchema>

export const ShouldRespectGracePeriodSchema = v.boolean()

export type ShouldRespectGracePeriod = v.InferOutput<typeof ShouldRespectGracePeriodSchema>

export const SetInstanceHealthQuerySchema = v.object({
  InstanceId: v.intersect([
    XmlStringMaxLen19Schema,
    v.pipe(v.any(), v.description('The ID of the instance.')),
  ]),
  HealthStatus: v.intersect([
    XmlStringMaxLen32Schema,
    v.pipe(
      v.any(),
      v.description(
        'The health status of the instance. Set to <code>Healthy</code> to have the instance remain in service. Set to <code>Unhealthy</code> to have the instance be out of service. Amazon EC2 Auto Scaling terminates and replaces the unhealthy instance.',
      ),
    ),
  ]),
  ShouldRespectGracePeriod: v.optional(
    v.intersect([
      ShouldRespectGracePeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If the Auto Scaling group of the specified instance has a <code>HealthCheckGracePeriod</code> specified for the group, by default, this call respects the grace period. Set this to <code>False</code>, to have the call not respect the grace period associated with the group.</p> <p>For more information about the health check grace period, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_CreateAutoScalingGroup.html">CreateAutoScalingGroup</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type SetInstanceHealthQuery = v.InferOutput<typeof SetInstanceHealthQuerySchema>

export const SetInstanceProtectionQuerySchema = v.object({
  InstanceIds: v.intersect([
    InstanceIdsSchema,
    v.pipe(v.any(), v.description('One or more instance IDs. You can specify up to 50 instances.')),
  ]),
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  ProtectedFromScaleIn: v.intersect([
    ProtectedFromScaleInSchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
      ),
    ),
  ]),
})

export type SetInstanceProtectionQuery = v.InferOutput<typeof SetInstanceProtectionQuerySchema>

export const StartInstanceRefreshTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  Strategy: v.optional(
    v.intersect([
      RefreshStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'The strategy to use for the instance refresh. The only valid value is <code>Rolling</code>.',
        ),
      ),
    ]),
  ),
  DesiredConfiguration: v.optional(
    v.intersect([
      DesiredConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The desired configuration. For example, the desired configuration can specify a new launch template or a new version of the current launch template.</p> <p>Once the instance refresh succeeds, Amazon EC2 Auto Scaling updates the settings of the Auto Scaling group to reflect the new desired configuration. </p> <note> <p>When you specify a new launch template or a new version of the current launch template for your desired configuration, consider enabling the <code>SkipMatching</code> property in preferences. If it's enabled, Amazon EC2 Auto Scaling skips replacing instances that already use the specified launch template and instance types. This can help you reduce the number of replacements that are required to apply updates. </p> </note>",
        ),
      ),
    ]),
  ),
  Preferences: v.optional(
    v.intersect([
      RefreshPreferencesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Sets your preferences for the instance refresh so that it performs as expected when you start it. Includes the instance warmup time, the minimum healthy percentage, and the behaviors that you want Amazon EC2 Auto Scaling to use if instances that are in <code>Standby</code> state or protected from scale in are found. You can also choose to enable additional features, such as the following:</p> <ul> <li> <p>Auto rollback</p> </li> <li> <p>Checkpoints</p> </li> <li> <p>CloudWatch alarms</p> </li> <li> <p>Skip matching</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type StartInstanceRefreshType = v.InferOutput<typeof StartInstanceRefreshTypeSchema>

export const TerminateInstanceInAutoScalingGroupTypeSchema = v.object({
  InstanceId: v.intersect([
    XmlStringMaxLen19Schema,
    v.pipe(v.any(), v.description('The ID of the instance.')),
  ]),
  ShouldDecrementDesiredCapacity: v.intersect([
    ShouldDecrementDesiredCapacitySchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether terminating the instance also decrements the size of the Auto Scaling group.',
      ),
    ),
  ]),
})

export type TerminateInstanceInAutoScalingGroupType = v.InferOutput<
  typeof TerminateInstanceInAutoScalingGroupTypeSchema
>

export const UpdateAutoScalingGroupTypeSchema = v.object({
  AutoScalingGroupName: v.intersect([
    XmlStringMaxLen255Schema,
    v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
  ]),
  LaunchConfigurationName: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the launch configuration. If you specify <code>LaunchConfigurationName</code> in your update request, you can't specify <code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>.",
        ),
      ),
    ]),
  ),
  LaunchTemplate: v.optional(
    v.intersect([
      LaunchTemplateSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          "The launch template and version to use to specify the updates. If you specify <code>LaunchTemplate</code> in your update request, you can't specify <code>LaunchConfigurationName</code> or <code>MixedInstancesPolicy</code>.",
        ),
      ),
    ]),
  ),
  MixedInstancesPolicy: v.optional(
    v.intersect([
      MixedInstancesPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  MinSize: v.optional(
    v.intersect([
      AutoScalingGroupMinSizeSchema,
      v.pipe(v.any(), v.description('The minimum size of the Auto Scaling group.')),
    ]),
  ),
  MaxSize: v.optional(
    v.intersect([
      AutoScalingGroupMaxSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum size of the Auto Scaling group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
        ),
      ),
    ]),
  ),
  DesiredCapacity: v.optional(
    v.intersect([
      AutoScalingGroupDesiredCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group.',
        ),
      ),
    ]),
  ),
  DefaultCooldown: v.optional(
    v.intersect([
      CooldownSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZonesSchema,
      v.pipe(v.any(), v.description('One or more Availability Zones for the group.')),
    ]),
  ),
  HealthCheckType: v.optional(
    v.intersect([
      XmlStringMaxLen32Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
        ),
      ),
    ]),
  ),
  HealthCheckGracePeriod: v.optional(
    v.intersect([
      HealthCheckGracePeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  PlacementGroup: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of an existing placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
        ),
      ),
    ]),
  ),
  VPCZoneIdentifier: v.optional(
    v.intersect([
      XmlStringMaxLen2047Schema,
      v.pipe(
        v.any(),
        v.description(
          'A comma-separated list of subnet IDs for a virtual private cloud (VPC). If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
        ),
      ),
    ]),
  ),
  TerminationPolicies: v.optional(
    v.intersect([
      TerminationPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A policy or a list of policies that are used to select the instances to terminate. The policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
        ),
      ),
    ]),
  ),
  NewInstancesProtectedFromScaleIn: v.optional(
    v.intersect([
      InstanceProtectedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  ServiceLinkedRoleARN: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  MaxInstanceLifetime: v.optional(
    v.intersect([
      MaxInstanceLifetimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). To clear a previously set value, specify a new value of 0. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  CapacityRebalance: v.optional(
    v.intersect([
      CapacityRebalanceEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables or disables Capacity Rebalancing. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ]),
  ),
  Context: v.optional(v.intersect([ContextSchema, v.pipe(v.any(), v.description('Reserved.'))])),
  DesiredCapacityType: v.optional(
    v.intersect([
      XmlStringMaxLen255Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
        ),
      ),
    ]),
  ),
  DefaultInstanceWarmup: v.optional(
    v.intersect([
      DefaultInstanceWarmupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type UpdateAutoScalingGroupType = v.InferOutput<typeof UpdateAutoScalingGroupTypeSchema>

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

export const getActionAttachInstancesHandler = defineHandler({
  query: v.object({
    InstanceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen19Schema),
      ),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('AttachInstances'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAttachInstancesHandler = defineHandler({
  query: v.object({ Action: v.literal('AttachInstances'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAttachLoadBalancerTargetGroupsHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    TargetGroupARNs: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(XmlStringMaxLen511Schema),
    ),
    Action: v.literal('AttachLoadBalancerTargetGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAttachLoadBalancerTargetGroupsHandler = defineHandler({
  query: v.object({
    Action: v.literal('AttachLoadBalancerTargetGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAttachLoadBalancersHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    LoadBalancerNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(XmlStringMaxLen255Schema),
    ),
    Action: v.literal('AttachLoadBalancers'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAttachLoadBalancersHandler = defineHandler({
  query: v.object({ Action: v.literal('AttachLoadBalancers'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAttachTrafficSourcesHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    TrafficSources: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TrafficSourceIdentifierSchema),
    ),
    Action: v.literal('AttachTrafficSources'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAttachTrafficSourcesHandler = defineHandler({
  query: v.object({ Action: v.literal('AttachTrafficSources'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionBatchDeleteScheduledActionHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ScheduledActionNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(XmlStringMaxLen255Schema),
    ),
    Action: v.literal('BatchDeleteScheduledAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionBatchDeleteScheduledActionHandler = defineHandler({
  query: v.object({
    Action: v.literal('BatchDeleteScheduledAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionBatchPutScheduledUpdateGroupActionHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ScheduledUpdateGroupActions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            ScheduledActionName: v.intersect([
              XmlStringMaxLen255Schema,
              v.pipe(v.any(), v.description('The name of the scaling action.')),
            ]),
            StartTime: v.optional(
              v.intersect([
                TimestampTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
                  ),
                ),
              ]),
            ),
            EndTime: v.optional(
              v.intersect([
                TimestampTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The date and time for the recurring schedule to end, in UTC.'),
                ),
              ]),
            ),
            Recurrence: v.optional(
              v.intersect([
                XmlStringMaxLen255Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
                  ),
                ),
              ]),
            ),
            MinSize: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(v.any(), v.description('The minimum size of the Auto Scaling group.')),
              ]),
            ),
            MaxSize: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(v.any(), v.description('The maximum size of the Auto Scaling group.')),
              ]),
            ),
            DesiredCapacity: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
                  ),
                ),
              ]),
            ),
            TimeZone: v.optional(
              v.intersect([
                XmlStringMaxLen255Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
          ),
        ),
      ),
    ),
    Action: v.literal('BatchPutScheduledUpdateGroupAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionBatchPutScheduledUpdateGroupActionHandler = defineHandler({
  query: v.object({
    Action: v.literal('BatchPutScheduledUpdateGroupAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCancelInstanceRefreshHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('CancelInstanceRefresh'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCancelInstanceRefreshHandler = defineHandler({
  query: v.object({ Action: v.literal('CancelInstanceRefresh'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCompleteLifecycleActionHandler = defineHandler({
  query: v.object({
    LifecycleHookName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9\-_\/]+/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
    LifecycleActionToken: v.optional(v.pipe(v.string(), v.codePoints(36))),
    LifecycleActionResult: v.string(),
    InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
    Action: v.literal('CompleteLifecycleAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCompleteLifecycleActionHandler = defineHandler({
  query: v.object({
    Action: v.literal('CompleteLifecycleAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateAutoScalingGroupHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    LaunchConfigurationName: v.optional(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    LaunchTemplate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            LaunchTemplateId: v.intersect([
              XmlStringMaxLen255Schema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                ),
              ),
            ]),
            LaunchTemplateName: v.intersect([
              LaunchTemplateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                ),
              ),
            ]),
            Version: v.intersect([
              XmlStringMaxLen255Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ),
    MixedInstancesPolicy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            LaunchTemplate: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    LaunchTemplateSpecification: v.intersect([
                      LaunchTemplateSpecificationSchema,
                      v.pipe(v.any(), v.description('The launch template.')),
                    ]),
                    Overrides: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                InstanceType: v.intersect([
                                  XmlStringMaxLen255Schema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                    ),
                                  ),
                                ]),
                                WeightedCapacity: v.intersect([
                                  XmlStringMaxLen32Schema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                    ),
                                  ),
                                ]),
                                LaunchTemplateSpecification: v.intersect([
                                  LaunchTemplateSpecificationSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                                    ),
                                  ),
                                ]),
                                InstanceRequirements: v.intersect([
                                  v.pipe(
                                    v.object({
                                      VCpuCount: v.intersect([
                                        v.pipe(
                                          v.object({
                                            Min: v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({ type: 'integer', minimum: 0 }),
                                                v.transform((input) => Number(input)),
                                                v.number(),
                                                v.safeInteger(),
                                                v.minValue(0),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description('The minimum number of vCPUs.'),
                                              ),
                                            ]),
                                            Max: v.optional(
                                              v.intersect([
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                  v.metadata({ type: 'integer', minimum: 0 }),
                                                  v.transform((input) => Number(input)),
                                                  v.number(),
                                                  v.safeInteger(),
                                                  v.minValue(0),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description('The maximum number of vCPUs.'),
                                                ),
                                              ]),
                                            ),
                                          }),
                                          v.description(
                                            'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          ),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            'The minimum and maximum number of vCPUs for an instance type.',
                                          ),
                                        ),
                                      ]),
                                      MemoryMiB: v.intersect([
                                        v.pipe(
                                          v.object({
                                            Min: v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({ type: 'integer', minimum: 0 }),
                                                v.transform((input) => Number(input)),
                                                v.number(),
                                                v.safeInteger(),
                                                v.minValue(0),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description('The memory minimum in MiB.'),
                                              ),
                                            ]),
                                            Max: v.optional(
                                              v.intersect([
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                  v.metadata({ type: 'integer', minimum: 0 }),
                                                  v.transform((input) => Number(input)),
                                                  v.number(),
                                                  v.safeInteger(),
                                                  v.minValue(0),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description('The memory maximum in MiB.'),
                                                ),
                                              ]),
                                            ),
                                          }),
                                          v.description(
                                            'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          ),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            'The minimum and maximum instance memory size for an instance type, in MiB.',
                                          ),
                                        ),
                                      ]),
                                      CpuManufacturers: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(CpuManufacturerSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                                            ),
                                          ),
                                        ]),
                                      ),
                                      MemoryGiBPerVCpu: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory minimum in GiB.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory maximum in GiB.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      ExcludedInstanceTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(ExcludedInstanceSchema),
                                            v.maxLength(400),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                            ),
                                          ),
                                        ]),
                                      ),
                                      InstanceGenerations: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(InstanceGenerationSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      SpotMaxPricePercentageOverLowestPrice: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', minimum: 0 }),
                                            v.transform((input) => Number(input)),
                                            v.number(),
                                            v.safeInteger(),
                                            v.minValue(0),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      OnDemandMaxPricePercentageOverLowestPrice: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', minimum: 0 }),
                                            v.transform((input) => Number(input)),
                                            v.number(),
                                            v.safeInteger(),
                                            v.minValue(0),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      BareMetal: v.optional(
                                        v.intersect([
                                          BareMetalSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      BurstablePerformance: v.optional(
                                        v.intersect([
                                          BurstablePerformanceSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      RequireHibernateSupport: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      NetworkInterfaceCount: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The minimum number of network interfaces.',
                                                    ),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The maximum number of network interfaces.',
                                                    ),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      LocalStorage: v.optional(
                                        v.intersect([
                                          LocalStorageSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      LocalStorageTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(LocalStorageTypeSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      TotalLocalStorageGB: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The storage minimum in GB.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The storage maximum in GB.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      BaselineEbsBandwidthMbps: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The minimum value in Mbps.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The maximum value in Mbps.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AcceleratorTypeSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorCount: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The minimum value.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The maximum value.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorManufacturers: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AcceleratorManufacturerSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorNames: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AcceleratorNameSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorTotalMemoryMiB: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory minimum in MiB.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory maximum in MiB.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      NetworkBandwidthGbps: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                    ),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                    ),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AllowedInstanceTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AllowedInstanceTypeSchema),
                                            v.maxLength(400),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                            ),
                                          ),
                                        ]),
                                      ),
                                    }),
                                    v.description(
                                      '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                            ),
                          ),
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Any properties that you specify override the same properties in the launch template.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                ),
              ),
            ]),
            InstancesDistribution: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    OnDemandAllocationStrategy: v.intersect([
                      XmlStringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                        ),
                      ),
                    ]),
                    OnDemandBaseCapacity: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                        ),
                      ),
                    ]),
                    OnDemandPercentageAboveBaseCapacity: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                        ),
                      ),
                    ]),
                    SpotAllocationStrategy: v.intersect([
                      XmlStringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                        ),
                      ),
                    ]),
                    SpotInstancePools: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                        ),
                      ),
                    ]),
                    SpotMaxPrice: v.intersect([
                      MixedInstanceSpotPriceSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
                ),
              ),
              v.pipe(v.any(), v.description('The instances distribution.')),
            ]),
          }),
        ),
        v.description(
          '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ),
    InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
    MinSize: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    MaxSize: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    DesiredCapacity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DefaultCooldown: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    AvailabilityZones: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    LoadBalancerNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    TargetGroupARNs: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen511Schema),
      ),
    ),
    HealthCheckType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
    HealthCheckGracePeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    PlacementGroup: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    VPCZoneIdentifier: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2047))),
    TerminationPolicies: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen1600Schema),
      ),
    ),
    NewInstancesProtectedFromScaleIn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    CapacityRebalance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    LifecycleHookSpecificationList: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              LifecycleHookName: v.intersect([
                AsciiStringMaxLen255Schema,
                v.pipe(v.any(), v.description('The name of the lifecycle hook.')),
              ]),
              LifecycleTransition: v.intersect([
                LifecycleTransitionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
              NotificationMetadata: v.optional(
                v.intersect([
                  XmlStringMaxLen1023Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
                    ),
                  ),
                ]),
              ),
              HeartbeatTimeout: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
                    ),
                  ),
                ]),
              ),
              DefaultResult: v.optional(
                v.intersect([
                  LifecycleActionResultSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
                    ),
                  ),
                ]),
              ),
              NotificationTargetARN: v.optional(
                v.intersect([
                  NotificationTargetResourceNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
                    ),
                  ),
                ]),
              ),
              RoleARN: v.optional(
                v.intersect([
                  XmlStringMaxLen255Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
                    ),
                  ),
                ]),
              ),
            }),
            v.description(
              '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            ),
          ),
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              ResourceId: v.optional(
                v.intersect([
                  XmlStringSchema,
                  v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
                ]),
              ),
              ResourceType: v.optional(
                v.intersect([
                  XmlStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                    ),
                  ),
                ]),
              ),
              Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
              Value: v.optional(
                v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
              ),
              PropagateAtLaunch: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines whether the tag is added to new instances as they are launched in the group.',
                    ),
                  ),
                ]),
              ),
            }),
            v.description('Describes a tag for an Auto Scaling group.'),
          ),
        ),
      ),
    ),
    ServiceLinkedRoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))),
    MaxInstanceLifetime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Context: v.optional(v.string()),
    DesiredCapacityType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    DefaultInstanceWarmup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    TrafficSources: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TrafficSourceIdentifierSchema),
      ),
    ),
    Action: v.literal('CreateAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateAutoScalingGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateLaunchConfigurationHandler = defineHandler({
  query: v.object({
    LaunchConfigurationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ImageId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    KeyName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    SecurityGroups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringSchema),
      ),
    ),
    ClassicLinkVPCId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    ClassicLinkVPCSecurityGroups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    UserData: v.optional(v.pipe(v.string(), v.maxCodePoints(21847))),
    InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
    InstanceType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    KernelId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    RamdiskId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    BlockDeviceMappings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              VirtualName: v.optional(
                v.intersect([
                  XmlStringMaxLen255Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the instance store volume (virtual device) to attach to an instance at launch. The name must be in the form ephemeral<i>X</i> where <i>X</i> is a number starting from zero (0), for example, <code>ephemeral0</code>.',
                    ),
                  ),
                ]),
              ),
              DeviceName: v.intersect([
                XmlStringMaxLen255Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The device name assigned to the volume (for example, <code>/dev/sdh</code> or <code>xvdh</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device naming on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>To define a block device mapping, set the device name and exactly one of the following properties: <code>Ebs</code>, <code>NoDevice</code>, or <code>VirtualName</code>.</p> </note>',
                  ),
                ),
              ]),
              Ebs: v.optional(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        SnapshotId: v.intersect([
                          XmlStringMaxLen255Schema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The snapshot ID of the volume to use.</p> <p>You must specify either a <code>VolumeSize</code> or a <code>SnapshotId</code>.</p>',
                            ),
                          ),
                        ]),
                        VolumeSize: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 1, maximum: 16384 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(1),
                            v.maxValue(16384),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type: </p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul> <p>You must specify either a <code>SnapshotId</code> or a <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
                            ),
                          ),
                        ]),
                        VolumeType: v.intersect([
                          BlockDeviceEbsVolumeTypeSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Valid values: <code>standard</code> | <code>io1</code> | <code>gp2</code> | <code>st1</code> | <code>sc1</code> | <code>gp3</code> </p>',
                            ),
                          ),
                        ]),
                        DeleteOnTermination: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling, the default value is <code>true</code>.',
                            ),
                          ),
                        ]),
                        Iops: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 100, maximum: 20000 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(100),
                            v.maxValue(20000),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For <code>gp3</code> and <code>io1</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting. </p> <p>The following are the supported values for each volume type: </p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. </p> <p> <code>Iops</code> is supported when the volume type is <code>gp3</code> or <code>io1</code> and required only when the volume type is <code>io1</code>. (Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.) </p>',
                            ),
                          ),
                        ]),
                        Encrypted: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>. If your AMI uses encrypted volumes, you can also only launch it on supported instance types.</p> <note> <p>If you are creating a volume from a snapshot, you cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS key ID when using a launch configuration.</p> <p>If you enable encryption by default, the EBS volumes that you create are always encrypted, either using the Amazon Web Services managed KMS key or a customer-managed KMS key, regardless of whether the snapshot was encrypted. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-data-protection.html#encryption">Use Amazon Web Services KMS keys to encrypt Amazon EBS volumes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
                            ),
                          ),
                        ]),
                        Throughput: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 125, maximum: 1000 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(125),
                            v.maxValue(1000),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The throughput (MiBps) to provision for a <code>gp3</code> volume.',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Information to attach an EBS volume to an instance at launch.'),
                  ),
                ]),
              ),
              NoDevice: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Setting this value to <code>true</code> prevents a volume that is included in the block device mapping of the AMI from being mapped to the specified device name at launch.</p> <p>If <code>NoDevice</code> is <code>true</code> for the root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling launches replacement instances.</p>',
                    ),
                  ),
                ]),
              ),
            }),
            v.description('Describes a block device mapping.'),
          ),
        ),
      ),
    ),
    InstanceMonitoring: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
        ),
      ),
    ),
    SpotPrice: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    IamInstanceProfile: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))),
    EbsOptimized: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    AssociatePublicIpAddress: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PlacementTenancy: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
    MetadataOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            HttpTokens: v.intersect([
              InstanceMetadataHttpTokensStateSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
                ),
              ),
            ]),
            HttpPutResponseHopLimit: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 64 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(64),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
                ),
              ),
            ]),
            HttpEndpoint: v.intersect([
              InstanceMetadataEndpointStateSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ),
    Action: v.literal('CreateLaunchConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateLaunchConfigurationHandler = defineHandler({
  query: v.object({
    Action: v.literal('CreateLaunchConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateOrUpdateTagsHandler = defineHandler({
  query: v.object({
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            ResourceId: v.optional(
              v.intersect([
                XmlStringSchema,
                v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
              ]),
            ),
            ResourceType: v.optional(
              v.intersect([
                XmlStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                  ),
                ),
              ]),
            ),
            Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
            Value: v.optional(
              v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
            ),
            PropagateAtLaunch: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Determines whether the tag is added to new instances as they are launched in the group.',
                  ),
                ),
              ]),
            ),
          }),
          v.description('Describes a tag for an Auto Scaling group.'),
        ),
      ),
    ),
    Action: v.literal('CreateOrUpdateTags'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateOrUpdateTagsHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateOrUpdateTags'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteAutoScalingGroupHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ForceDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DeleteAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteAutoScalingGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteLaunchConfigurationHandler = defineHandler({
  query: v.object({
    LaunchConfigurationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('DeleteLaunchConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteLaunchConfigurationHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteLaunchConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteLifecycleHookHandler = defineHandler({
  query: v.object({
    LifecycleHookName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9\-_\/]+/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('DeleteLifecycleHook'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteLifecycleHookHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteLifecycleHook'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteNotificationConfigurationHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    TopicARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('DeleteNotificationConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteNotificationConfigurationHandler = defineHandler({
  query: v.object({
    Action: v.literal('DeleteNotificationConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeletePolicyHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
    Action: v.literal('DeletePolicy'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeletePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('DeletePolicy'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteScheduledActionHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ScheduledActionName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('DeleteScheduledAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteScheduledActionHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteScheduledAction'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteTagsHandler = defineHandler({
  query: v.object({
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            ResourceId: v.optional(
              v.intersect([
                XmlStringSchema,
                v.pipe(v.any(), v.description('The name of the Auto Scaling group.')),
              ]),
            ),
            ResourceType: v.optional(
              v.intersect([
                XmlStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                  ),
                ),
              ]),
            ),
            Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
            Value: v.optional(
              v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
            ),
            PropagateAtLaunch: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Determines whether the tag is added to new instances as they are launched in the group.',
                  ),
                ),
              ]),
            ),
          }),
          v.description('Describes a tag for an Auto Scaling group.'),
        ),
      ),
    ),
    Action: v.literal('DeleteTags'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteTagsHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteTags'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteWarmPoolHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ForceDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('DeleteWarmPool'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteWarmPoolHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteWarmPool'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeAccountLimits'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeAccountLimits'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAdjustmentTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAdjustmentTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAdjustmentTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAdjustmentTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAutoScalingGroupsHandler = defineHandler({
  query: v.object({
    AutoScalingGroupNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  XmlStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
                    ),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(XmlStringSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            ),
          ),
        ),
      ),
    ),
    Action: v.literal('DescribeAutoScalingGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAutoScalingGroupsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAutoScalingGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAutoScalingInstancesHandler = defineHandler({
  query: v.object({
    InstanceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen19Schema),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAutoScalingInstances'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAutoScalingInstancesHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeAutoScalingInstances'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAutoScalingNotificationTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAutoScalingNotificationTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAutoScalingNotificationTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeAutoScalingNotificationTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeInstanceRefreshesHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    InstanceRefreshIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeInstanceRefreshes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeInstanceRefreshesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeInstanceRefreshes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeLaunchConfigurationsHandler = defineHandler({
  query: v.object({
    LaunchConfigurationNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeLaunchConfigurations'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeLaunchConfigurationsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeLaunchConfigurations'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeLifecycleHookTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeLifecycleHookTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeLifecycleHookTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeLifecycleHookTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeLifecycleHooksHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    LifecycleHookNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AsciiStringMaxLen255Schema),
        v.maxLength(50),
      ),
    ),
    Action: v.literal('DescribeLifecycleHooks'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeLifecycleHooksHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeLifecycleHooks'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeLoadBalancerTargetGroupsHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeLoadBalancerTargetGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeLoadBalancerTargetGroupsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeLoadBalancerTargetGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeLoadBalancersHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeLoadBalancers'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeLoadBalancersHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeLoadBalancers'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeMetricCollectionTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeMetricCollectionTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeMetricCollectionTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeMetricCollectionTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeNotificationConfigurationsHandler = defineHandler({
  query: v.object({
    AutoScalingGroupNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeNotificationConfigurations'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeNotificationConfigurationsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeNotificationConfigurations'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribePoliciesHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    PolicyNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceNameSchema),
      ),
    ),
    PolicyTypes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen64Schema),
      ),
    ),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribePolicies'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribePoliciesHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribePolicies'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeScalingActivitiesHandler = defineHandler({
  query: v.object({
    ActivityIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringSchema),
      ),
    ),
    AutoScalingGroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    IncludeDeletedGroups: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeScalingActivities'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeScalingActivitiesHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeScalingActivities'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeScalingProcessTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeScalingProcessTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeScalingProcessTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeScalingProcessTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeScheduledActionsHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    ScheduledActionNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    StartTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    EndTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeScheduledActions'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeScheduledActionsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeScheduledActions'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTagsHandler = defineHandler({
  query: v.object({
    Filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  XmlStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
                    ),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(XmlStringSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            ),
          ),
        ),
      ),
    ),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeTags'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTagsHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeTags'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTerminationPolicyTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeTerminationPolicyTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTerminationPolicyTypesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeTerminationPolicyTypes'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTrafficSourcesHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    TrafficSourceType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    NextToken: v.optional(v.string()),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('DescribeTrafficSources'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTrafficSourcesHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeTrafficSources'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeWarmPoolHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    MaxRecords: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeWarmPool'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeWarmPoolHandler = defineHandler({
  query: v.object({
    MaxRecords: v.optional(v.string()),
    NextToken: v.optional(v.string()),
    Action: v.literal('DescribeWarmPool'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetachInstancesHandler = defineHandler({
  query: v.object({
    InstanceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen19Schema),
      ),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ShouldDecrementDesiredCapacity: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('DetachInstances'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetachInstancesHandler = defineHandler({
  query: v.object({ Action: v.literal('DetachInstances'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetachLoadBalancerTargetGroupsHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    TargetGroupARNs: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(XmlStringMaxLen511Schema),
    ),
    Action: v.literal('DetachLoadBalancerTargetGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetachLoadBalancerTargetGroupsHandler = defineHandler({
  query: v.object({
    Action: v.literal('DetachLoadBalancerTargetGroups'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetachLoadBalancersHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    LoadBalancerNames: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(XmlStringMaxLen255Schema),
    ),
    Action: v.literal('DetachLoadBalancers'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetachLoadBalancersHandler = defineHandler({
  query: v.object({ Action: v.literal('DetachLoadBalancers'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDetachTrafficSourcesHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    TrafficSources: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TrafficSourceIdentifierSchema),
    ),
    Action: v.literal('DetachTrafficSources'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDetachTrafficSourcesHandler = defineHandler({
  query: v.object({ Action: v.literal('DetachTrafficSources'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDisableMetricsCollectionHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Metrics: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    Action: v.literal('DisableMetricsCollection'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDisableMetricsCollectionHandler = defineHandler({
  query: v.object({
    Action: v.literal('DisableMetricsCollection'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionEnableMetricsCollectionHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Metrics: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    Granularity: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('EnableMetricsCollection'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionEnableMetricsCollectionHandler = defineHandler({
  query: v.object({
    Action: v.literal('EnableMetricsCollection'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionEnterStandbyHandler = defineHandler({
  query: v.object({
    InstanceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen19Schema),
      ),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ShouldDecrementDesiredCapacity: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('EnterStandby'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionEnterStandbyHandler = defineHandler({
  query: v.object({ Action: v.literal('EnterStandby'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionExecutePolicyHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
    HonorCooldown: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    MetricValue: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    BreachThreshold: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    Action: v.literal('ExecutePolicy'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionExecutePolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('ExecutePolicy'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionExitStandbyHandler = defineHandler({
  query: v.object({
    InstanceIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen19Schema),
      ),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('ExitStandby'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionExitStandbyHandler = defineHandler({
  query: v.object({ Action: v.literal('ExitStandby'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionGetPredictiveScalingForecastHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    StartTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    EndTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Action: v.literal('GetPredictiveScalingForecast'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionGetPredictiveScalingForecastHandler = defineHandler({
  query: v.object({
    Action: v.literal('GetPredictiveScalingForecast'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutLifecycleHookHandler = defineHandler({
  query: v.object({
    LifecycleHookName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9\-_\/]+/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    LifecycleTransition: v.optional(v.string()),
    RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    NotificationTargetARN: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    NotificationMetadata: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1023))),
    HeartbeatTimeout: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DefaultResult: v.optional(v.string()),
    Action: v.literal('PutLifecycleHook'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutLifecycleHookHandler = defineHandler({
  query: v.object({ Action: v.literal('PutLifecycleHook'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutNotificationConfigurationHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    TopicARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    NotificationTypes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(XmlStringMaxLen255Schema),
    ),
    Action: v.literal('PutNotificationConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutNotificationConfigurationHandler = defineHandler({
  query: v.object({
    Action: v.literal('PutNotificationConfiguration'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutScalingPolicyHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    PolicyType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
    AdjustmentType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    MinAdjustmentStep: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    MinAdjustmentMagnitude: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    ScalingAdjustment: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Cooldown: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    MetricAggregationType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
    StepAdjustments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              MetricIntervalLowerBound: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
                    ),
                  ),
                ]),
              ),
              MetricIntervalUpperBound: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
                    ),
                  ),
                ]),
              ),
              ScalingAdjustment: v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
                  ),
                ),
              ]),
            }),
            v.description(
              '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            ),
          ),
        ),
      ),
    ),
    EstimatedInstanceWarmup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    TargetTrackingConfiguration: v.optional(
      v.pipe(
        v.object({
          PredefinedMetricSpecification: v.optional(
            v.intersect([
              PredefinedMetricSpecificationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A predefined metric. You must specify either a predefined metric or a customized metric.',
                ),
              ),
            ]),
          ),
          CustomizedMetricSpecification: v.optional(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    MetricName: v.intersect([
                      MetricNameSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                        ),
                      ),
                    ]),
                    Namespace: v.intersect([
                      MetricNamespaceSchema,
                      v.pipe(v.any(), v.description('The namespace of the metric.')),
                    ]),
                    Dimensions: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(MetricDimensionSchema),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                        ),
                      ),
                    ]),
                    Statistic: v.intersect([
                      MetricStatisticSchema,
                      v.pipe(v.any(), v.description('The statistic of the metric.')),
                    ]),
                    Unit: v.intersect([
                      MetricUnitSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                        ),
                      ),
                    ]),
                    Metrics: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.object({
                              Id: v.intersect([
                                XmlStringMaxLen255Schema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                  ),
                                ),
                              ]),
                              Expression: v.optional(
                                v.intersect([
                                  XmlStringMaxLen2047Schema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                    ),
                                  ),
                                ]),
                              ),
                              MetricStat: v.optional(
                                v.intersect([
                                  v.pipe(
                                    v.object({
                                      Metric: v.intersect([
                                        v.pipe(
                                          v.object({
                                            Namespace: v.intersect([
                                              MetricNamespaceSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                ),
                                              ),
                                            ]),
                                            MetricName: v.intersect([
                                              MetricNameSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description('The name of the metric.'),
                                              ),
                                            ]),
                                            Dimensions: v.optional(
                                              v.intersect([
                                                v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  ),
                                                  v.array(MetricDimensionSchema),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          }),
                                          v.description('Represents a specific metric. '),
                                        ),
                                        v.pipe(v.any(), v.description('The metric to use.')),
                                      ]),
                                      Stat: v.intersect([
                                        XmlStringMetricStatSchema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
                                          ),
                                        ),
                                      ]),
                                      Unit: v.optional(
                                        v.intersect([
                                          MetricUnitSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                            ),
                                          ),
                                        ]),
                                      ),
                                    }),
                                    v.description(
                                      '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                    ),
                                  ),
                                ]),
                              ),
                              Label: v.optional(
                                v.intersect([
                                  XmlStringMetricLabelSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                    ),
                                  ),
                                ]),
                              ),
                              ReturnData: v.optional(
                                v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                    ),
                                  ),
                                ]),
                              ),
                            }),
                            v.description(
                              'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
                            ),
                          ),
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'A customized metric. You must specify either a predefined metric or a customized metric.',
                ),
              ),
            ]),
          ),
          TargetValue: v.intersect([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.pipe(
              v.any(),
              v.description(
                '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
              ),
            ),
          ]),
          DisableScaleIn: v.optional(
            v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
                ),
              ),
            ]),
          ),
        }),
        v.description(
          'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        ),
      ),
    ),
    Enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    PredictiveScalingConfiguration: v.optional(
      v.pipe(
        v.object({
          MetricSpecifications: v.intersect([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    TargetValue: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                        ),
                      ),
                    ]),
                    PredefinedMetricPairSpecification: v.optional(
                      v.intersect([
                        PredictiveScalingPredefinedMetricPairSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
                          ),
                        ),
                      ]),
                    ),
                    PredefinedScalingMetricSpecification: v.optional(
                      v.intersect([
                        PredictiveScalingPredefinedScalingMetricSchema,
                        v.pipe(
                          v.any(),
                          v.description('The predefined scaling metric specification.'),
                        ),
                      ]),
                    ),
                    PredefinedLoadMetricSpecification: v.optional(
                      v.intersect([
                        PredictiveScalingPredefinedLoadMetricSchema,
                        v.pipe(v.any(), v.description('The predefined load metric specification.')),
                      ]),
                    ),
                    CustomizedScalingMetricSpecification: v.optional(
                      v.intersect([
                        v.pipe(
                          v.object({
                            MetricDataQueries: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.object({
                                      Id: v.intersect([
                                        XmlStringMaxLen255Schema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                          ),
                                        ),
                                      ]),
                                      Expression: v.optional(
                                        v.intersect([
                                          XmlStringMaxLen1023Schema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      MetricStat: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.object({
                                              Metric: v.intersect([
                                                v.pipe(
                                                  v.object({
                                                    Namespace: v.intersect([
                                                      MetricNamespaceSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                        ),
                                                      ),
                                                    ]),
                                                    MetricName: v.intersect([
                                                      MetricNameSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description('The name of the metric.'),
                                                      ),
                                                    ]),
                                                    Dimensions: v.optional(
                                                      v.intersect([
                                                        v.pipe(
                                                          v.unknown(),
                                                          v.transform((input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          ),
                                                          v.array(MetricDimensionSchema),
                                                        ),
                                                        v.pipe(
                                                          v.any(),
                                                          v.description(
                                                            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  }),
                                                  v.description('Represents a specific metric. '),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                  ),
                                                ),
                                              ]),
                                              Stat: v.intersect([
                                                XmlStringMetricStatSchema,
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                  ),
                                                ),
                                              ]),
                                              Unit: v.optional(
                                                v.intersect([
                                                  MetricUnitSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                            }),
                                            v.description(
                                              '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      Label: v.optional(
                                        v.intersect([
                                          XmlStringMetricLabelSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      ReturnData: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                    }),
                                    v.description(
                                      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                    ),
                                  ),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                ),
                              ),
                            ]),
                          }),
                          v.description(
                            'Describes a custom scaling metric for a predictive scaling policy.',
                          ),
                        ),
                        v.pipe(
                          v.any(),
                          v.description('The customized scaling metric specification.'),
                        ),
                      ]),
                    ),
                    CustomizedLoadMetricSpecification: v.optional(
                      v.intersect([
                        v.pipe(
                          v.object({
                            MetricDataQueries: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.object({
                                      Id: v.intersect([
                                        XmlStringMaxLen255Schema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                          ),
                                        ),
                                      ]),
                                      Expression: v.optional(
                                        v.intersect([
                                          XmlStringMaxLen1023Schema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      MetricStat: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.object({
                                              Metric: v.intersect([
                                                v.pipe(
                                                  v.object({
                                                    Namespace: v.intersect([
                                                      MetricNamespaceSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                        ),
                                                      ),
                                                    ]),
                                                    MetricName: v.intersect([
                                                      MetricNameSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description('The name of the metric.'),
                                                      ),
                                                    ]),
                                                    Dimensions: v.optional(
                                                      v.intersect([
                                                        v.pipe(
                                                          v.unknown(),
                                                          v.transform((input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          ),
                                                          v.array(MetricDimensionSchema),
                                                        ),
                                                        v.pipe(
                                                          v.any(),
                                                          v.description(
                                                            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  }),
                                                  v.description('Represents a specific metric. '),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                  ),
                                                ),
                                              ]),
                                              Stat: v.intersect([
                                                XmlStringMetricStatSchema,
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                  ),
                                                ),
                                              ]),
                                              Unit: v.optional(
                                                v.intersect([
                                                  MetricUnitSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                            }),
                                            v.description(
                                              '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      Label: v.optional(
                                        v.intersect([
                                          XmlStringMetricLabelSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      ReturnData: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                    }),
                                    v.description(
                                      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                    ),
                                  ),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                ),
                              ),
                            ]),
                          }),
                          v.description(
                            'Describes a custom load metric for a predictive scaling policy.',
                          ),
                        ),
                        v.pipe(v.any(), v.description('The customized load metric specification.')),
                      ]),
                    ),
                    CustomizedCapacityMetricSpecification: v.optional(
                      v.intersect([
                        v.pipe(
                          v.object({
                            MetricDataQueries: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.object({
                                      Id: v.intersect([
                                        XmlStringMaxLen255Schema,
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
                                          ),
                                        ),
                                      ]),
                                      Expression: v.optional(
                                        v.intersect([
                                          XmlStringMaxLen1023Schema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      MetricStat: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.object({
                                              Metric: v.intersect([
                                                v.pipe(
                                                  v.object({
                                                    Namespace: v.intersect([
                                                      MetricNamespaceSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
                                                        ),
                                                      ),
                                                    ]),
                                                    MetricName: v.intersect([
                                                      MetricNameSchema,
                                                      v.pipe(
                                                        v.any(),
                                                        v.description('The name of the metric.'),
                                                      ),
                                                    ]),
                                                    Dimensions: v.optional(
                                                      v.intersect([
                                                        v.pipe(
                                                          v.unknown(),
                                                          v.transform((input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          ),
                                                          v.array(MetricDimensionSchema),
                                                        ),
                                                        v.pipe(
                                                          v.any(),
                                                          v.description(
                                                            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  }),
                                                  v.description('Represents a specific metric. '),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
                                                  ),
                                                ),
                                              ]),
                                              Stat: v.intersect([
                                                XmlStringMetricStatSchema,
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
                                                  ),
                                                ),
                                              ]),
                                              Unit: v.optional(
                                                v.intersect([
                                                  MetricUnitSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                            }),
                                            v.description(
                                              '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      Label: v.optional(
                                        v.intersect([
                                          XmlStringMetricLabelSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      ReturnData: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                    }),
                                    v.description(
                                      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                                    ),
                                  ),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
                                ),
                              ),
                            ]),
                          }),
                          v.description(
                            'Describes a customized capacity metric for a predictive scaling policy.',
                          ),
                        ),
                        v.pipe(
                          v.any(),
                          v.description('The customized capacity metric specification.'),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                  ),
                ),
              ),
            ),
            v.pipe(
              v.any(),
              v.description(
                '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
              ),
            ),
          ]),
          Mode: v.optional(
            v.intersect([
              PredictiveScalingModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
                ),
              ),
            ]),
          ),
          SchedulingBufferTime: v.optional(
            v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
                ),
              ),
            ]),
          ),
          MaxCapacityBreachBehavior: v.optional(
            v.intersect([
              PredictiveScalingMaxCapacityBreachBehaviorSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
                ),
              ),
            ]),
          ),
          MaxCapacityBuffer: v.optional(
            v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
                ),
              ),
            ]),
          ),
        }),
        v.description(
          'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        ),
      ),
    ),
    Action: v.literal('PutScalingPolicy'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutScalingPolicyHandler = defineHandler({
  query: v.object({ Action: v.literal('PutScalingPolicy'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutScheduledUpdateGroupActionHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ScheduledActionName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    StartTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    EndTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    Recurrence: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    MinSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    MaxSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DesiredCapacity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    TimeZone: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    Action: v.literal('PutScheduledUpdateGroupAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutScheduledUpdateGroupActionHandler = defineHandler({
  query: v.object({
    Action: v.literal('PutScheduledUpdateGroupAction'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionPutWarmPoolHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    MaxGroupPreparedCapacity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-1),
      ),
    ),
    MinSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    PoolState: v.optional(v.picklist(['Stopped', 'Running', 'Hibernated'])),
    InstanceReusePolicy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ReuseOnScaleIn: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ),
    Action: v.literal('PutWarmPool'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionPutWarmPoolHandler = defineHandler({
  query: v.object({ Action: v.literal('PutWarmPool'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRecordLifecycleActionHeartbeatHandler = defineHandler({
  query: v.object({
    LifecycleHookName: v.pipe(
      v.string(),
      v.regex(/[A-Za-z0-9\-_\/]+/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
    LifecycleActionToken: v.optional(v.pipe(v.string(), v.codePoints(36))),
    InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
    Action: v.literal('RecordLifecycleActionHeartbeat'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRecordLifecycleActionHeartbeatHandler = defineHandler({
  query: v.object({
    Action: v.literal('RecordLifecycleActionHeartbeat'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionResumeProcessesHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ScalingProcesses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    Action: v.literal('ResumeProcesses'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionResumeProcessesHandler = defineHandler({
  query: v.object({ Action: v.literal('ResumeProcesses'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRollbackInstanceRefreshHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Action: v.literal('RollbackInstanceRefresh'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRollbackInstanceRefreshHandler = defineHandler({
  query: v.object({
    Action: v.literal('RollbackInstanceRefresh'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetDesiredCapacityHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    DesiredCapacity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    HonorCooldown: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('SetDesiredCapacity'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetDesiredCapacityHandler = defineHandler({
  query: v.object({ Action: v.literal('SetDesiredCapacity'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetInstanceHealthHandler = defineHandler({
  query: v.object({
    InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19)),
    HealthStatus: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
    ShouldRespectGracePeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Action: v.literal('SetInstanceHealth'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetInstanceHealthHandler = defineHandler({
  query: v.object({ Action: v.literal('SetInstanceHealth'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetInstanceProtectionHandler = defineHandler({
  query: v.object({
    InstanceIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(XmlStringMaxLen19Schema),
    ),
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ProtectedFromScaleIn: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('SetInstanceProtection'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetInstanceProtectionHandler = defineHandler({
  query: v.object({ Action: v.literal('SetInstanceProtection'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionStartInstanceRefreshHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    Strategy: v.optional(v.literal('Rolling')),
    DesiredConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            LaunchTemplate: v.intersect([
              LaunchTemplateSpecificationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
                ),
              ),
            ]),
            MixedInstancesPolicy: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    LaunchTemplate: v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            LaunchTemplateSpecification: v.intersect([
                              LaunchTemplateSpecificationSchema,
                              v.pipe(v.any(), v.description('The launch template.')),
                            ]),
                            Overrides: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        InstanceType: v.intersect([
                                          XmlStringMaxLen255Schema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                            ),
                                          ),
                                        ]),
                                        WeightedCapacity: v.intersect([
                                          XmlStringMaxLen32Schema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                            ),
                                          ),
                                        ]),
                                        LaunchTemplateSpecification: v.intersect([
                                          LaunchTemplateSpecificationSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                                            ),
                                          ),
                                        ]),
                                        InstanceRequirements: v.intersect([
                                          v.pipe(
                                            v.object({
                                              VCpuCount: v.intersect([
                                                v.pipe(
                                                  v.object({
                                                    Min: v.intersect([
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({ type: 'integer', minimum: 0 }),
                                                        v.transform((input) => Number(input)),
                                                        v.number(),
                                                        v.safeInteger(),
                                                        v.minValue(0),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description(
                                                          'The minimum number of vCPUs.',
                                                        ),
                                                      ),
                                                    ]),
                                                    Max: v.optional(
                                                      v.intersect([
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                          v.metadata({
                                                            type: 'integer',
                                                            minimum: 0,
                                                          }),
                                                          v.transform((input) => Number(input)),
                                                          v.number(),
                                                          v.safeInteger(),
                                                          v.minValue(0),
                                                        ),
                                                        v.pipe(
                                                          v.any(),
                                                          v.description(
                                                            'The maximum number of vCPUs.',
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  }),
                                                  v.description(
                                                    'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  ),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    'The minimum and maximum number of vCPUs for an instance type.',
                                                  ),
                                                ),
                                              ]),
                                              MemoryMiB: v.intersect([
                                                v.pipe(
                                                  v.object({
                                                    Min: v.intersect([
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                        v.metadata({ type: 'integer', minimum: 0 }),
                                                        v.transform((input) => Number(input)),
                                                        v.number(),
                                                        v.safeInteger(),
                                                        v.minValue(0),
                                                      ),
                                                      v.pipe(
                                                        v.any(),
                                                        v.description('The memory minimum in MiB.'),
                                                      ),
                                                    ]),
                                                    Max: v.optional(
                                                      v.intersect([
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                          v.metadata({
                                                            type: 'integer',
                                                            minimum: 0,
                                                          }),
                                                          v.transform((input) => Number(input)),
                                                          v.number(),
                                                          v.safeInteger(),
                                                          v.minValue(0),
                                                        ),
                                                        v.pipe(
                                                          v.any(),
                                                          v.description(
                                                            'The memory maximum in MiB.',
                                                          ),
                                                        ),
                                                      ]),
                                                    ),
                                                  }),
                                                  v.description(
                                                    'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                  ),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description(
                                                    'The minimum and maximum instance memory size for an instance type, in MiB.',
                                                  ),
                                                ),
                                              ]),
                                              CpuManufacturers: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(CpuManufacturerSchema),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              MemoryGiBPerVCpu: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(
                                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                            ),
                                                            v.metadata({
                                                              type: 'number',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.finite(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The memory minimum in GiB.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(
                                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                            ),
                                                            v.metadata({
                                                              type: 'number',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.finite(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The memory maximum in GiB.',
                                                            ),
                                                          ),
                                                        ]),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              ExcludedInstanceTypes: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(ExcludedInstanceSchema),
                                                    v.maxLength(400),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              InstanceGenerations: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(InstanceGenerationSchema),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              SpotMaxPricePercentageOverLowestPrice: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              OnDemandMaxPricePercentageOverLowestPrice: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              BareMetal: v.optional(
                                                v.intersect([
                                                  BareMetalSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              BurstablePerformance: v.optional(
                                                v.intersect([
                                                  BurstablePerformanceSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              RequireHibernateSupport: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                    ),
                                                    v.transform((input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              NetworkInterfaceCount: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The minimum number of network interfaces.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The maximum number of network interfaces.',
                                                            ),
                                                          ),
                                                        ]),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              LocalStorage: v.optional(
                                                v.intersect([
                                                  LocalStorageSchema,
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              LocalStorageTypes: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(LocalStorageTypeSchema),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              TotalLocalStorageGB: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(
                                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                            ),
                                                            v.metadata({
                                                              type: 'number',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.finite(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The storage minimum in GB.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(
                                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                            ),
                                                            v.metadata({
                                                              type: 'number',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.finite(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The storage maximum in GB.',
                                                            ),
                                                          ),
                                                        ]),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              BaselineEbsBandwidthMbps: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The minimum value in Mbps.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The maximum value in Mbps.',
                                                            ),
                                                          ),
                                                        ]),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              AcceleratorTypes: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(AcceleratorTypeSchema),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              AcceleratorCount: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description('The minimum value.'),
                                                          ),
                                                        ]),
                                                        Max: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description('The maximum value.'),
                                                          ),
                                                        ]),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              AcceleratorManufacturers: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(AcceleratorManufacturerSchema),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              AcceleratorNames: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(AcceleratorNameSchema),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              AcceleratorTotalMemoryMiB: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The memory minimum in MiB.',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                            v.metadata({
                                                              type: 'integer',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.safeInteger(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The memory maximum in MiB.',
                                                            ),
                                                          ),
                                                        ]),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              NetworkBandwidthGbps: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        Min: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(
                                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                            ),
                                                            v.metadata({
                                                              type: 'number',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.finite(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                            ),
                                                          ),
                                                        ]),
                                                        Max: v.intersect([
                                                          v.pipe(
                                                            v.string(),
                                                            v.regex(
                                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                            ),
                                                            v.metadata({
                                                              type: 'number',
                                                              minimum: 0,
                                                            }),
                                                            v.transform((input) => Number(input)),
                                                            v.number(),
                                                            v.finite(),
                                                            v.minValue(0),
                                                          ),
                                                          v.pipe(
                                                            v.any(),
                                                            v.description(
                                                              'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                            ),
                                                          ),
                                                        ]),
                                                      }),
                                                    ),
                                                    v.description(
                                                      '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                              AllowedInstanceTypes: v.optional(
                                                v.intersect([
                                                  v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(AllowedInstanceTypeSchema),
                                                    v.maxLength(400),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                            }),
                                            v.description(
                                              '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                            ),
                                          ),
                                        ]),
                                      }),
                                    ),
                                    v.description(
                                      "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                                    ),
                                  ),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'Any properties that you specify override the same properties in the launch template.',
                                ),
                              ),
                            ]),
                          }),
                        ),
                        v.description(
                          'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                        ),
                      ),
                    ]),
                    InstancesDistribution: v.intersect([
                      v.pipe(
                        v.partial(
                          v.object({
                            OnDemandAllocationStrategy: v.intersect([
                              XmlStringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                                ),
                              ),
                            ]),
                            OnDemandBaseCapacity: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                                ),
                              ),
                            ]),
                            OnDemandPercentageAboveBaseCapacity: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                                ),
                              ),
                            ]),
                            SpotAllocationStrategy: v.intersect([
                              XmlStringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                                ),
                              ),
                            ]),
                            SpotInstancePools: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                                ),
                              ),
                            ]),
                            SpotMaxPrice: v.intersect([
                              MixedInstanceSpotPriceSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                                ),
                              ),
                            ]),
                          }),
                        ),
                        v.description(
                          'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
                        ),
                      ),
                      v.pipe(v.any(), v.description('The instances distribution.')),
                    ]),
                  }),
                ),
                v.description(
                  '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
        ),
      ),
    ),
    Preferences: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MinHealthyPercentage: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              v.pipe(
                v.any(),
                v.description(
                  "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
                ),
              ),
            ]),
            InstanceWarmup: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
                ),
              ),
            ]),
            CheckpointPercentages: v.intersect([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                ),
              ),
            ]),
            CheckpointDelay: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 172800 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(172800),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
                ),
              ),
            ]),
            SkipMatching: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                ),
              ),
            ]),
            AutoRollback: v.intersect([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                ),
              ),
            ]),
            ScaleInProtectedInstances: v.intersect([
              ScaleInProtectedInstancesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
                ),
              ),
            ]),
            StandbyInstances: v.intersect([
              StandbyInstancesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
                ),
              ),
            ]),
            AlarmSpecification: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    Alarms: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(XmlStringMaxLen255Schema),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Specifies the CloudWatch alarm specification to use in an instance refresh.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Describes the preferences for an instance refresh.'),
      ),
    ),
    Action: v.literal('StartInstanceRefresh'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionStartInstanceRefreshHandler = defineHandler({
  query: v.object({ Action: v.literal('StartInstanceRefresh'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSuspendProcessesHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ScalingProcesses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    Action: v.literal('SuspendProcesses'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSuspendProcessesHandler = defineHandler({
  query: v.object({ Action: v.literal('SuspendProcesses'), Version: v.literal('2011-01-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionTerminateInstanceInAutoScalingGroupHandler = defineHandler({
  query: v.object({
    InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19)),
    ShouldDecrementDesiredCapacity: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    Action: v.literal('TerminateInstanceInAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionTerminateInstanceInAutoScalingGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('TerminateInstanceInAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionUpdateAutoScalingGroupHandler = defineHandler({
  query: v.object({
    AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    LaunchConfigurationName: v.optional(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    ),
    LaunchTemplate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            LaunchTemplateId: v.intersect([
              XmlStringMaxLen255Schema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                ),
              ),
            ]),
            LaunchTemplateName: v.intersect([
              LaunchTemplateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                ),
              ),
            ]),
            Version: v.intersect([
              XmlStringMaxLen255Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        ),
      ),
    ),
    MixedInstancesPolicy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            LaunchTemplate: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    LaunchTemplateSpecification: v.intersect([
                      LaunchTemplateSpecificationSchema,
                      v.pipe(v.any(), v.description('The launch template.')),
                    ]),
                    Overrides: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                InstanceType: v.intersect([
                                  XmlStringMaxLen255Schema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
                                    ),
                                  ),
                                ]),
                                WeightedCapacity: v.intersect([
                                  XmlStringMaxLen32Schema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
                                    ),
                                  ),
                                ]),
                                LaunchTemplateSpecification: v.intersect([
                                  LaunchTemplateSpecificationSchema,
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
                                    ),
                                  ),
                                ]),
                                InstanceRequirements: v.intersect([
                                  v.pipe(
                                    v.object({
                                      VCpuCount: v.intersect([
                                        v.pipe(
                                          v.object({
                                            Min: v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({ type: 'integer', minimum: 0 }),
                                                v.transform((input) => Number(input)),
                                                v.number(),
                                                v.safeInteger(),
                                                v.minValue(0),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description('The minimum number of vCPUs.'),
                                              ),
                                            ]),
                                            Max: v.optional(
                                              v.intersect([
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                  v.metadata({ type: 'integer', minimum: 0 }),
                                                  v.transform((input) => Number(input)),
                                                  v.number(),
                                                  v.safeInteger(),
                                                  v.minValue(0),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description('The maximum number of vCPUs.'),
                                                ),
                                              ]),
                                            ),
                                          }),
                                          v.description(
                                            'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          ),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            'The minimum and maximum number of vCPUs for an instance type.',
                                          ),
                                        ),
                                      ]),
                                      MemoryMiB: v.intersect([
                                        v.pipe(
                                          v.object({
                                            Min: v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                v.metadata({ type: 'integer', minimum: 0 }),
                                                v.transform((input) => Number(input)),
                                                v.number(),
                                                v.safeInteger(),
                                                v.minValue(0),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description('The memory minimum in MiB.'),
                                              ),
                                            ]),
                                            Max: v.optional(
                                              v.intersect([
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                  v.metadata({ type: 'integer', minimum: 0 }),
                                                  v.transform((input) => Number(input)),
                                                  v.number(),
                                                  v.safeInteger(),
                                                  v.minValue(0),
                                                ),
                                                v.pipe(
                                                  v.any(),
                                                  v.description('The memory maximum in MiB.'),
                                                ),
                                              ]),
                                            ),
                                          }),
                                          v.description(
                                            'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                          ),
                                        ),
                                        v.pipe(
                                          v.any(),
                                          v.description(
                                            'The minimum and maximum instance memory size for an instance type, in MiB.',
                                          ),
                                        ),
                                      ]),
                                      CpuManufacturers: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(CpuManufacturerSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
                                            ),
                                          ),
                                        ]),
                                      ),
                                      MemoryGiBPerVCpu: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory minimum in GiB.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory maximum in GiB.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      ExcludedInstanceTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(ExcludedInstanceSchema),
                                            v.maxLength(400),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                            ),
                                          ),
                                        ]),
                                      ),
                                      InstanceGenerations: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(InstanceGenerationSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      SpotMaxPricePercentageOverLowestPrice: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', minimum: 0 }),
                                            v.transform((input) => Number(input)),
                                            v.number(),
                                            v.safeInteger(),
                                            v.minValue(0),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      OnDemandMaxPricePercentageOverLowestPrice: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                                            v.metadata({ type: 'integer', minimum: 0 }),
                                            v.transform((input) => Number(input)),
                                            v.number(),
                                            v.safeInteger(),
                                            v.minValue(0),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      BareMetal: v.optional(
                                        v.intersect([
                                          BareMetalSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      BurstablePerformance: v.optional(
                                        v.intersect([
                                          BurstablePerformanceSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      RequireHibernateSupport: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                            v.transform((input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      NetworkInterfaceCount: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The minimum number of network interfaces.',
                                                    ),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The maximum number of network interfaces.',
                                                    ),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      LocalStorage: v.optional(
                                        v.intersect([
                                          LocalStorageSchema,
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      LocalStorageTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(LocalStorageTypeSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      TotalLocalStorageGB: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The storage minimum in GB.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The storage maximum in GB.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      BaselineEbsBandwidthMbps: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The minimum value in Mbps.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The maximum value in Mbps.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AcceleratorTypeSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorCount: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The minimum value.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The maximum value.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorManufacturers: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AcceleratorManufacturerSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorNames: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AcceleratorNameSchema),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AcceleratorTotalMemoryMiB: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory minimum in MiB.'),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                                    v.metadata({ type: 'integer', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.safeInteger(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description('The memory maximum in MiB.'),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      NetworkBandwidthGbps: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Min: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
                                                    ),
                                                  ),
                                                ]),
                                                Max: v.intersect([
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number', minimum: 0 }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                    v.minValue(0),
                                                  ),
                                                  v.pipe(
                                                    v.any(),
                                                    v.description(
                                                      'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
                                                    ),
                                                  ),
                                                ]),
                                              }),
                                            ),
                                            v.description(
                                              '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
                                            ),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                                            ),
                                          ),
                                        ]),
                                      ),
                                      AllowedInstanceTypes: v.optional(
                                        v.intersect([
                                          v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(AllowedInstanceTypeSchema),
                                            v.maxLength(400),
                                          ),
                                          v.pipe(
                                            v.any(),
                                            v.description(
                                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                            ),
                                          ),
                                        ]),
                                      ),
                                    }),
                                    v.description(
                                      '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
                            ),
                          ),
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Any properties that you specify override the same properties in the launch template.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                ),
              ),
            ]),
            InstancesDistribution: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    OnDemandAllocationStrategy: v.intersect([
                      XmlStringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
                        ),
                      ),
                    ]),
                    OnDemandBaseCapacity: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
                        ),
                      ),
                    ]),
                    OnDemandPercentageAboveBaseCapacity: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
                        ),
                      ),
                    ]),
                    SpotAllocationStrategy: v.intersect([
                      XmlStringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
                        ),
                      ),
                    ]),
                    SpotInstancePools: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
                        ),
                      ),
                    ]),
                    SpotMaxPrice: v.intersect([
                      MixedInstanceSpotPriceSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
                ),
              ),
              v.pipe(v.any(), v.description('The instances distribution.')),
            ]),
          }),
        ),
        v.description(
          '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
      ),
    ),
    MinSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    MaxSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DesiredCapacity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    DefaultCooldown: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    AvailabilityZones: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
    ),
    HealthCheckType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
    HealthCheckGracePeriod: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    PlacementGroup: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    VPCZoneIdentifier: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2047))),
    TerminationPolicies: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen1600Schema),
      ),
    ),
    NewInstancesProtectedFromScaleIn: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ServiceLinkedRoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))),
    MaxInstanceLifetime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    CapacityRebalance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    Context: v.optional(v.string()),
    DesiredCapacityType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    DefaultInstanceWarmup: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    Action: v.literal('UpdateAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionUpdateAutoScalingGroupHandler = defineHandler({
  query: v.object({
    Action: v.literal('UpdateAutoScalingGroup'),
    Version: v.literal('2011-01-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
