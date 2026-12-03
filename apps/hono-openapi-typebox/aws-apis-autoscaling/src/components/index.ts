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

export const XmlStringMaxLen19Schema = Type.String({
  ref: 'XmlStringMaxLen19',
  minLength: 1,
  maxLength: 19,
})

export type XmlStringMaxLen19 = Static<typeof XmlStringMaxLen19Schema>

export const ResourceContentionFaultSchema = Type.Any({ ref: 'ResourceContentionFault' })

export type ResourceContentionFault = Static<typeof ResourceContentionFaultSchema>

export const ServiceLinkedRoleFailureSchema = Type.Any({ ref: 'ServiceLinkedRoleFailure' })

export type ServiceLinkedRoleFailure = Static<typeof ServiceLinkedRoleFailureSchema>

export const AttachLoadBalancerTargetGroupsResultTypeSchema = Type.Object(
  {},
  { ref: 'AttachLoadBalancerTargetGroupsResultType' },
)

export type AttachLoadBalancerTargetGroupsResultType = Static<
  typeof AttachLoadBalancerTargetGroupsResultTypeSchema
>

export const XmlStringMaxLen511Schema = Type.String({
  ref: 'XmlStringMaxLen511',
  minLength: 1,
  maxLength: 511,
})

export type XmlStringMaxLen511 = Static<typeof XmlStringMaxLen511Schema>

export const AttachLoadBalancersResultTypeSchema = Type.Object(
  {},
  { ref: 'AttachLoadBalancersResultType' },
)

export type AttachLoadBalancersResultType = Static<typeof AttachLoadBalancersResultTypeSchema>

export const XmlStringMaxLen255Schema = Type.String({
  ref: 'XmlStringMaxLen255',
  minLength: 1,
  maxLength: 255,
})

export type XmlStringMaxLen255 = Static<typeof XmlStringMaxLen255Schema>

export const AttachTrafficSourcesResultTypeSchema = Type.Object(
  {},
  { ref: 'AttachTrafficSourcesResultType', examples: [{}] },
)

export type AttachTrafficSourcesResultType = Static<typeof AttachTrafficSourcesResultTypeSchema>

export const TrafficSourceIdentifierSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      XmlStringMaxLen511Schema,
      Type.Any({
        description:
          '<p>Identifies the traffic source.</p> <p>For Application Load Balancers, Gateway Load Balancers, Network Load Balancers, and VPC Lattice, this will be the Amazon Resource Name (ARN) for a target group in this account and Region. For Classic Load Balancers, this will be the name of the Classic Load Balancer in this account and Region.</p> <p>For example: </p> <ul> <li> <p>Application Load Balancer ARN: <code>arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/1234567890123456</code> </p> </li> <li> <p>Classic Load Balancer name: <code>my-classic-load-balancer</code> </p> </li> <li> <p>VPC Lattice ARN: <code>arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-1234567890123456</code> </p> </li> </ul> <p>To get the ARN of a target group for a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer, or the name of a Classic Load Balancer, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operations.</p> <p>To get the ARN of a target group for VPC Lattice, use the VPC Lattice <a href="https://docs.aws.amazon.com/vpc-lattice/latest/APIReference/API_GetTargetGroup.html">GetTargetGroup</a> API operation.</p>',
      }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen511Schema,
        Type.Any({
          description:
            '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
        }),
      ]),
    ),
  },
  { ref: 'TrafficSourceIdentifier', description: 'Identifying information for a traffic source.' },
)

export type TrafficSourceIdentifier = Static<typeof TrafficSourceIdentifierSchema>

export const XmlStringMaxLen64Schema = Type.String({
  ref: 'XmlStringMaxLen64',
  minLength: 1,
  maxLength: 64,
})

export type XmlStringMaxLen64 = Static<typeof XmlStringMaxLen64Schema>

export const XmlStringSchema = Type.String({ ref: 'XmlString' })

export type XmlString = Static<typeof XmlStringSchema>

export const FailedScheduledUpdateGroupActionRequestSchema = Type.Object(
  {
    ScheduledActionName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the scheduled action.' }),
    ]),
    ErrorCode: Type.Optional(
      Type.Intersect([XmlStringMaxLen64Schema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The error message accompanying the error code.' }),
      ]),
    ),
  },
  {
    ref: 'FailedScheduledUpdateGroupActionRequest',
    description: 'Describes a scheduled action that could not be created, updated, or deleted.',
  },
)

export type FailedScheduledUpdateGroupActionRequest = Static<
  typeof FailedScheduledUpdateGroupActionRequestSchema
>

export const FailedScheduledUpdateGroupActionRequestsSchema = Type.Array(
  FailedScheduledUpdateGroupActionRequestSchema,
  { ref: 'FailedScheduledUpdateGroupActionRequests' },
)

export type FailedScheduledUpdateGroupActionRequests = Static<
  typeof FailedScheduledUpdateGroupActionRequestsSchema
>

export const BatchDeleteScheduledActionAnswerSchema = Type.Object(
  {
    FailedScheduledActions: Type.Optional(
      Type.Intersect([
        FailedScheduledUpdateGroupActionRequestsSchema,
        Type.Any({
          description:
            'The names of the scheduled actions that could not be deleted, including an error message.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteScheduledActionAnswer' },
)

export type BatchDeleteScheduledActionAnswer = Static<typeof BatchDeleteScheduledActionAnswerSchema>

export const BatchPutScheduledUpdateGroupActionAnswerSchema = Type.Object(
  {
    FailedScheduledUpdateGroupActions: Type.Optional(
      Type.Intersect([
        FailedScheduledUpdateGroupActionRequestsSchema,
        Type.Any({
          description:
            'The names of the scheduled actions that could not be created or updated, including an error message.',
        }),
      ]),
    ),
  },
  { ref: 'BatchPutScheduledUpdateGroupActionAnswer' },
)

export type BatchPutScheduledUpdateGroupActionAnswer = Static<
  typeof BatchPutScheduledUpdateGroupActionAnswerSchema
>

export const TimestampTypeSchema = Type.String({ ref: 'TimestampType', format: 'date-time' })

export type TimestampType = Static<typeof TimestampTypeSchema>

export const AutoScalingGroupMinSizeSchema = Type.Integer({ ref: 'AutoScalingGroupMinSize' })

export type AutoScalingGroupMinSize = Static<typeof AutoScalingGroupMinSizeSchema>

export const AutoScalingGroupMaxSizeSchema = Type.Integer({ ref: 'AutoScalingGroupMaxSize' })

export type AutoScalingGroupMaxSize = Static<typeof AutoScalingGroupMaxSizeSchema>

export const AutoScalingGroupDesiredCapacitySchema = Type.Integer({
  ref: 'AutoScalingGroupDesiredCapacity',
})

export type AutoScalingGroupDesiredCapacity = Static<typeof AutoScalingGroupDesiredCapacitySchema>

export const ScheduledUpdateGroupActionRequestSchema = Type.Object(
  {
    ScheduledActionName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the scaling action.' }),
    ]),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description:
            '<p>The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2019-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p> <p>If you try to schedule the action in the past, Amazon EC2 Auto Scaling returns an error message.</p>',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The date and time for the recurring schedule to end, in UTC.' }),
      ]),
    ),
    Recurrence: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The recurring schedule for the action, in Unix cron syntax format. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMinSizeSchema,
        Type.Any({ description: 'The minimum size of the Auto Scaling group.' }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMaxSizeSchema,
        Type.Any({ description: 'The maximum size of the Auto Scaling group.' }),
      ]),
    ),
    DesiredCapacity: Type.Optional(
      Type.Intersect([
        AutoScalingGroupDesiredCapacitySchema,
        Type.Any({
          description:
            'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
        }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledUpdateGroupActionRequest',
    description:
      'Describes information used for one or more scheduled scaling action updates in a <a>BatchPutScheduledUpdateGroupAction</a> operation.',
  },
)

export type ScheduledUpdateGroupActionRequest = Static<
  typeof ScheduledUpdateGroupActionRequestSchema
>

export const AlreadyExistsFaultSchema = Type.Any({ ref: 'AlreadyExistsFault' })

export type AlreadyExistsFault = Static<typeof AlreadyExistsFaultSchema>

export const LimitExceededFaultSchema = Type.Any({ ref: 'LimitExceededFault' })

export type LimitExceededFault = Static<typeof LimitExceededFaultSchema>

export const CancelInstanceRefreshAnswerSchema = Type.Object(
  {
    InstanceRefreshId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
        }),
      ]),
    ),
  },
  {
    ref: 'CancelInstanceRefreshAnswer',
    examples: [{ InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' }],
  },
)

export type CancelInstanceRefreshAnswer = Static<typeof CancelInstanceRefreshAnswerSchema>

export const ActiveInstanceRefreshNotFoundFaultSchema = Type.Any({
  ref: 'ActiveInstanceRefreshNotFoundFault',
})

export type ActiveInstanceRefreshNotFoundFault = Static<
  typeof ActiveInstanceRefreshNotFoundFaultSchema
>

export const CompleteLifecycleActionAnswerSchema = Type.Object(
  {},
  { ref: 'CompleteLifecycleActionAnswer' },
)

export type CompleteLifecycleActionAnswer = Static<typeof CompleteLifecycleActionAnswerSchema>

export const LaunchTemplateNameSchema = Type.String({
  ref: 'LaunchTemplateName',
  pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+',
  minLength: 3,
  maxLength: 128,
})

export type LaunchTemplateName = Static<typeof LaunchTemplateNameSchema>

export const LaunchTemplateSpecificationSchema = Type.Object(
  {
    LaunchTemplateId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
        }),
      ]),
    ),
    LaunchTemplateName: Type.Optional(
      Type.Intersect([
        LaunchTemplateNameSchema,
        Type.Any({
          description:
            '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchTemplateSpecification',
    description:
      'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  },
)

export type LaunchTemplateSpecification = Static<typeof LaunchTemplateSpecificationSchema>

export const XmlStringMaxLen32Schema = Type.String({
  ref: 'XmlStringMaxLen32',
  minLength: 1,
  maxLength: 32,
})

export type XmlStringMaxLen32 = Static<typeof XmlStringMaxLen32Schema>

export const NullablePositiveIntegerSchema = Type.Integer({
  ref: 'NullablePositiveInteger',
  minimum: 0,
})

export type NullablePositiveInteger = Static<typeof NullablePositiveIntegerSchema>

export const VCpuCountRequestSchema = Type.Object(
  {
    Min: Type.Intersect([
      NullablePositiveIntegerSchema,
      Type.Any({ description: 'The minimum number of vCPUs.' }),
    ]),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The maximum number of vCPUs.' }),
      ]),
    ),
  },
  {
    ref: 'VCpuCountRequest',
    description:
      'Specifies the minimum and maximum for the <code>VCpuCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type VCpuCountRequest = Static<typeof VCpuCountRequestSchema>

export const MemoryMiBRequestSchema = Type.Object(
  {
    Min: Type.Intersect([
      NullablePositiveIntegerSchema,
      Type.Any({ description: 'The memory minimum in MiB.' }),
    ]),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The memory maximum in MiB.' }),
      ]),
    ),
  },
  {
    ref: 'MemoryMiBRequest',
    description:
      'Specifies the minimum and maximum for the <code>MemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type MemoryMiBRequest = Static<typeof MemoryMiBRequestSchema>

export const CpuManufacturerSchema = Type.Union(
  [Type.Literal('intel'), Type.Literal('amd'), Type.Literal('amazon-web-services')],
  { ref: 'CpuManufacturer' },
)

export type CpuManufacturer = Static<typeof CpuManufacturerSchema>

export const CpuManufacturersSchema = Type.Array(CpuManufacturerSchema, { ref: 'CpuManufacturers' })

export type CpuManufacturers = Static<typeof CpuManufacturersSchema>

export const NullablePositiveDoubleSchema = Type.Number({
  ref: 'NullablePositiveDouble',
  minimum: 0,
})

export type NullablePositiveDouble = Static<typeof NullablePositiveDoubleSchema>

export const MemoryGiBPerVCpuRequestSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        NullablePositiveDoubleSchema,
        Type.Any({ description: 'The memory minimum in GiB.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveDoubleSchema,
        Type.Any({ description: 'The memory maximum in GiB.' }),
      ]),
    ),
  },
  {
    ref: 'MemoryGiBPerVCpuRequest',
    description:
      'Specifies the minimum and maximum for the <code>MemoryGiBPerVCpu</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type MemoryGiBPerVCpuRequest = Static<typeof MemoryGiBPerVCpuRequestSchema>

export const ExcludedInstanceSchema = Type.String({
  ref: 'ExcludedInstance',
  pattern: '[a-zA-Z0-9\\.\\*\\-]+',
  minLength: 1,
  maxLength: 30,
})

export type ExcludedInstance = Static<typeof ExcludedInstanceSchema>

export const ExcludedInstanceTypesSchema = Type.Array(ExcludedInstanceSchema, {
  ref: 'ExcludedInstanceTypes',
  maxItems: 400,
})

export type ExcludedInstanceTypes = Static<typeof ExcludedInstanceTypesSchema>

export const InstanceGenerationSchema = Type.Union(
  [Type.Literal('current'), Type.Literal('previous')],
  { ref: 'InstanceGeneration' },
)

export type InstanceGeneration = Static<typeof InstanceGenerationSchema>

export const InstanceGenerationsSchema = Type.Array(InstanceGenerationSchema, {
  ref: 'InstanceGenerations',
})

export type InstanceGenerations = Static<typeof InstanceGenerationsSchema>

export const BareMetalSchema = Type.Union(
  [Type.Literal('included'), Type.Literal('excluded'), Type.Literal('required')],
  { ref: 'BareMetal' },
)

export type BareMetal = Static<typeof BareMetalSchema>

export const BurstablePerformanceSchema = Type.Union(
  [Type.Literal('included'), Type.Literal('excluded'), Type.Literal('required')],
  { ref: 'BurstablePerformance' },
)

export type BurstablePerformance = Static<typeof BurstablePerformanceSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const NetworkInterfaceCountRequestSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The minimum number of network interfaces.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The maximum number of network interfaces.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkInterfaceCountRequest',
    description:
      'Specifies the minimum and maximum for the <code>NetworkInterfaceCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type NetworkInterfaceCountRequest = Static<typeof NetworkInterfaceCountRequestSchema>

export const LocalStorageSchema = Type.Union(
  [Type.Literal('included'), Type.Literal('excluded'), Type.Literal('required')],
  { ref: 'LocalStorage' },
)

export type LocalStorage = Static<typeof LocalStorageSchema>

export const LocalStorageTypeSchema = Type.Union([Type.Literal('hdd'), Type.Literal('ssd')], {
  ref: 'LocalStorageType',
})

export type LocalStorageType = Static<typeof LocalStorageTypeSchema>

export const LocalStorageTypesSchema = Type.Array(LocalStorageTypeSchema, {
  ref: 'LocalStorageTypes',
})

export type LocalStorageTypes = Static<typeof LocalStorageTypesSchema>

export const TotalLocalStorageGBRequestSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        NullablePositiveDoubleSchema,
        Type.Any({ description: 'The storage minimum in GB.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveDoubleSchema,
        Type.Any({ description: 'The storage maximum in GB.' }),
      ]),
    ),
  },
  {
    ref: 'TotalLocalStorageGBRequest',
    description:
      'Specifies the minimum and maximum for the <code>TotalLocalStorageGB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type TotalLocalStorageGBRequest = Static<typeof TotalLocalStorageGBRequestSchema>

export const BaselineEbsBandwidthMbpsRequestSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The minimum value in Mbps.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The maximum value in Mbps.' }),
      ]),
    ),
  },
  {
    ref: 'BaselineEbsBandwidthMbpsRequest',
    description:
      'Specifies the minimum and maximum for the <code>BaselineEbsBandwidthMbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type BaselineEbsBandwidthMbpsRequest = Static<typeof BaselineEbsBandwidthMbpsRequestSchema>

export const AcceleratorTypeSchema = Type.Union(
  [Type.Literal('gpu'), Type.Literal('fpga'), Type.Literal('inference')],
  { ref: 'AcceleratorType' },
)

export type AcceleratorType = Static<typeof AcceleratorTypeSchema>

export const AcceleratorTypesSchema = Type.Array(AcceleratorTypeSchema, { ref: 'AcceleratorTypes' })

export type AcceleratorTypes = Static<typeof AcceleratorTypesSchema>

export const AcceleratorCountRequestSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The minimum value.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The maximum value.' }),
      ]),
    ),
  },
  {
    ref: 'AcceleratorCountRequest',
    description:
      'Specifies the minimum and maximum for the <code>AcceleratorCount</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type AcceleratorCountRequest = Static<typeof AcceleratorCountRequestSchema>

export const AcceleratorManufacturerSchema = Type.Union(
  [
    Type.Literal('nvidia'),
    Type.Literal('amd'),
    Type.Literal('amazon-web-services'),
    Type.Literal('xilinx'),
  ],
  { ref: 'AcceleratorManufacturer' },
)

export type AcceleratorManufacturer = Static<typeof AcceleratorManufacturerSchema>

export const AcceleratorManufacturersSchema = Type.Array(AcceleratorManufacturerSchema, {
  ref: 'AcceleratorManufacturers',
})

export type AcceleratorManufacturers = Static<typeof AcceleratorManufacturersSchema>

export const AcceleratorNameSchema = Type.Union(
  [
    Type.Literal('a100'),
    Type.Literal('v100'),
    Type.Literal('k80'),
    Type.Literal('t4'),
    Type.Literal('m60'),
    Type.Literal('radeon-pro-v520'),
    Type.Literal('vu9p'),
  ],
  { ref: 'AcceleratorName' },
)

export type AcceleratorName = Static<typeof AcceleratorNameSchema>

export const AcceleratorNamesSchema = Type.Array(AcceleratorNameSchema, { ref: 'AcceleratorNames' })

export type AcceleratorNames = Static<typeof AcceleratorNamesSchema>

export const AcceleratorTotalMemoryMiBRequestSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The memory minimum in MiB.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({ description: 'The memory maximum in MiB.' }),
      ]),
    ),
  },
  {
    ref: 'AcceleratorTotalMemoryMiBRequest',
    description:
      'Specifies the minimum and maximum for the <code>AcceleratorTotalMemoryMiB</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.',
  },
)

export type AcceleratorTotalMemoryMiBRequest = Static<typeof AcceleratorTotalMemoryMiBRequestSchema>

export const NetworkBandwidthGbpsRequestSchema = Type.Object(
  {
    Min: Type.Optional(
      Type.Intersect([
        NullablePositiveDoubleSchema,
        Type.Any({
          description: 'The minimum amount of network bandwidth, in gigabits per second (Gbps).',
        }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        NullablePositiveDoubleSchema,
        Type.Any({
          description: 'The maximum amount of network bandwidth, in gigabits per second (Gbps).',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkBandwidthGbpsRequest',
    description:
      '<p>Specifies the minimum and maximum for the <code>NetworkBandwidthGbps</code> object when you specify <a>InstanceRequirements</a> for an Auto Scaling group.</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
  },
)

export type NetworkBandwidthGbpsRequest = Static<typeof NetworkBandwidthGbpsRequestSchema>

export const AllowedInstanceTypeSchema = Type.String({
  ref: 'AllowedInstanceType',
  pattern: '[a-zA-Z0-9\\.\\*\\-]+',
  minLength: 1,
  maxLength: 30,
})

export type AllowedInstanceType = Static<typeof AllowedInstanceTypeSchema>

export const AllowedInstanceTypesSchema = Type.Array(AllowedInstanceTypeSchema, {
  ref: 'AllowedInstanceTypes',
  maxItems: 400,
})

export type AllowedInstanceTypes = Static<typeof AllowedInstanceTypesSchema>

export const InstanceRequirementsSchema = Type.Object(
  {
    VCpuCount: Type.Intersect([
      VCpuCountRequestSchema,
      Type.Any({ description: 'The minimum and maximum number of vCPUs for an instance type.' }),
    ]),
    MemoryMiB: Type.Intersect([
      MemoryMiBRequestSchema,
      Type.Any({
        description: 'The minimum and maximum instance memory size for an instance type, in MiB.',
      }),
    ]),
    CpuManufacturers: Type.Optional(
      Type.Intersect([
        CpuManufacturersSchema,
        Type.Any({
          description:
            "<p>Lists which specific CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU hardware manufacturer with the CPU hardware architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template. </p> </note> <p>Default: Any manufacturer</p>",
        }),
      ]),
    ),
    MemoryGiBPerVCpu: Type.Optional(
      Type.Intersect([
        MemoryGiBPerVCpuRequestSchema,
        Type.Any({
          description:
            '<p>The minimum and maximum amount of memory per vCPU for an instance type, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
        }),
      ]),
    ),
    ExcludedInstanceTypes: Type.Optional(
      Type.Intersect([
        ExcludedInstanceTypesSchema,
        Type.Any({
          description:
            "<p>The instance types to exclude. You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>. </p> <p>For example, if you specify <code>c5*</code>, you are excluding the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
        }),
      ]),
    ),
    InstanceGenerations: Type.Optional(
      Type.Intersect([
        InstanceGenerationsSchema,
        Type.Any({
          description:
            '<p>Indicates whether current or previous generation instance types are included.</p> <ul> <li> <p>For current generation instance types, specify <code>current</code>. The current generation includes EC2 instance types currently recommended for use. This typically includes the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </li> <li> <p>For previous generation instance types, specify <code>previous</code>.</p> </li> </ul> <p>Default: Any current or previous generation</p>',
        }),
      ]),
    ),
    SpotMaxPricePercentageOverLowestPrice: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({
          description:
            '<p>The price protection threshold for Spot Instances. This is the maximum you’ll pay for a Spot Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>100</code> </p>',
        }),
      ]),
    ),
    OnDemandMaxPricePercentageOverLowestPrice: Type.Optional(
      Type.Intersect([
        NullablePositiveIntegerSchema,
        Type.Any({
          description:
            '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage higher than the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 Auto Scaling selects instance types with your attributes, we will exclude instance types whose price is higher than your threshold. The parameter accepts an integer, which Amazon EC2 Auto Scaling interprets as a percentage. To turn off price protection, specify a high value, such as <code>999999</code>. </p> <p>If you set <code>DesiredCapacityType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per vCPU or per memory price instead of the per instance price. </p> <p>Default: <code>20</code> </p>',
        }),
      ]),
    ),
    BareMetal: Type.Optional(
      Type.Intersect([
        BareMetalSchema,
        Type.Any({
          description:
            '<p>Indicates whether bare metal instance types are included, excluded, or required.</p> <p>Default: <code>excluded</code> </p>',
        }),
      ]),
    ),
    BurstablePerformance: Type.Optional(
      Type.Intersect([
        BurstablePerformanceSchema,
        Type.Any({
          description:
            '<p>Indicates whether burstable performance instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>excluded</code> </p>',
        }),
      ]),
    ),
    RequireHibernateSupport: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether instance types must provide On-Demand Instance hibernation support.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    NetworkInterfaceCount: Type.Optional(
      Type.Intersect([
        NetworkInterfaceCountRequestSchema,
        Type.Any({
          description:
            '<p>The minimum and maximum number of network interfaces for an instance type.</p> <p>Default: No minimum or maximum limits</p>',
        }),
      ]),
    ),
    LocalStorage: Type.Optional(
      Type.Intersect([
        LocalStorageSchema,
        Type.Any({
          description:
            '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: <code>included</code> </p>',
        }),
      ]),
    ),
    LocalStorageTypes: Type.Optional(
      Type.Intersect([
        LocalStorageTypesSchema,
        Type.Any({
          description:
            '<p>Indicates the type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: Any local storage type</p>',
        }),
      ]),
    ),
    TotalLocalStorageGB: Type.Optional(
      Type.Intersect([
        TotalLocalStorageGBRequestSchema,
        Type.Any({
          description:
            '<p>The minimum and maximum total local storage size for an instance type, in GB.</p> <p>Default: No minimum or maximum limits</p>',
        }),
      ]),
    ),
    BaselineEbsBandwidthMbps: Type.Optional(
      Type.Intersect([
        BaselineEbsBandwidthMbpsRequestSchema,
        Type.Any({
          description:
            '<p>The minimum and maximum baseline bandwidth performance for an instance type, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Default: No minimum or maximum limits</p>',
        }),
      ]),
    ),
    AcceleratorTypes: Type.Optional(
      Type.Intersect([
        AcceleratorTypesSchema,
        Type.Any({
          description:
            '<p>Lists the accelerator types that must be on an instance type.</p> <ul> <li> <p>For instance types with GPU accelerators, specify <code>gpu</code>.</p> </li> <li> <p>For instance types with FPGA accelerators, specify <code>fpga</code>.</p> </li> <li> <p>For instance types with inference accelerators, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
        }),
      ]),
    ),
    AcceleratorCount: Type.Optional(
      Type.Intersect([
        AcceleratorCountRequestSchema,
        Type.Any({
          description:
            '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) for an instance type.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
        }),
      ]),
    ),
    AcceleratorManufacturers: Type.Optional(
      Type.Intersect([
        AcceleratorManufacturersSchema,
        Type.Any({
          description:
            '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
        }),
      ]),
    ),
    AcceleratorNames: Type.Optional(
      Type.Intersect([
        AcceleratorNamesSchema,
        Type.Any({
          description:
            '<p>Lists the accelerators that must be on an instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code>vu9p</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
        }),
      ]),
    ),
    AcceleratorTotalMemoryMiB: Type.Optional(
      Type.Intersect([
        AcceleratorTotalMemoryMiBRequestSchema,
        Type.Any({
          description:
            '<p>The minimum and maximum total memory size for the accelerators on an instance type, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
        }),
      ]),
    ),
    NetworkBandwidthGbps: Type.Optional(
      Type.Intersect([
        NetworkBandwidthGbpsRequestSchema,
        Type.Any({
          description:
            '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
        }),
      ]),
    ),
    AllowedInstanceTypes: Type.Optional(
      Type.Intersect([
        AllowedInstanceTypesSchema,
        Type.Any({
          description:
            "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>, Amazon EC2 Auto Scaling will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 Auto Scaling will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceRequirements',
    description:
      '<p>The attributes for the instance types for a mixed instances policy. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 Auto Scaling can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For help determining which instance types match your attributes before you apply them to your Auto Scaling group, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html#ec2fleet-get-instance-types-from-instance-requirements">Preview instance types with specified attributes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
  },
)

export type InstanceRequirements = Static<typeof InstanceRequirementsSchema>

export const LaunchTemplateOverridesSchema = Type.Object(
  {
    InstanceType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The instance type, such as <code>m3.xlarge</code>. You must specify an instance type that is supported in your requested Region and Availability Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify up to 40 instance types per Auto Scaling group.</p>',
        }),
      ]),
    ),
    WeightedCapacity: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen32Schema,
        Type.Any({
          description:
            '<p>If you provide a list of instance types to use, you can specify the number of capacity units provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other relative performance characteristic. When a Spot or On-Demand Instance is launched, the capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances until the desired capacity is totally fulfilled, even if this results in an overage. For example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can only launch an instance with a <code>WeightedCapacity</code> of five units, the instance is launched, and the desired capacity is exceeded by three units. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-instance-weighting.html">Configuring instance weighting for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. Value must be in the range of 1–999.</p> <p>If you specify a value for <code>WeightedCapacity</code> for one instance type, you must specify a value for <code>WeightedCapacity</code> for all of them.</p> <important> <p>Every Auto Scaling group has three size parameters (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances. </p> </important>',
        }),
      ]),
    ),
    LaunchTemplateSpecification: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            '<p>Provides a launch template for the specified instance type or set of instance requirements. For example, some instance types might require a launch template with a different AMI. If not provided, Amazon EC2 Auto Scaling uses the launch template that\'s specified in the <code>LaunchTemplate</code> definition. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups-launch-template-overrides.html">Specifying a different launch template for an instance type</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>You can specify up to 20 launch templates per Auto Scaling group. The launch templates specified in the overrides and in the <code>LaunchTemplate</code> definition count towards this limit.</p>',
        }),
      ]),
    ),
    InstanceRequirements: Type.Optional(
      Type.Intersect([
        InstanceRequirementsSchema,
        Type.Any({
          description:
            "<p>The instance requirements. Amazon EC2 Auto Scaling uses your specified requirements to identify instance types. Then, it uses your On-Demand and Spot allocation strategies to launch instances from these instance types.</p> <p>You can specify up to four separate sets of instance requirements per Auto Scaling group. This is useful for provisioning instances from different Amazon Machine Images (AMIs) in the same Auto Scaling group. To do this, create the AMIs and create a new launch template for each AMI. Then, create a compatible set of instance requirements for each launch template. </p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchTemplateOverrides',
    description:
      "<p>Use this structure to let Amazon EC2 Auto Scaling do the following when the Auto Scaling group has a mixed instances policy:</p> <ul> <li> <p>Override the instance type that is specified in the launch template.</p> </li> <li> <p>Use multiple instance types.</p> </li> </ul> <p>Specify the instance types that you want, or define your instance requirements instead and let Amazon EC2 Auto Scaling provision the available instance types that meet your requirements. This can provide Amazon EC2 Auto Scaling with a larger selection of instance types to choose from when fulfilling Spot and On-Demand capacities. You can view which instance types are matched before you apply the instance requirements to your Auto Scaling group.</p> <p>After you define your instance requirements, you don't have to keep updating these settings to get new EC2 instance types automatically. Amazon EC2 Auto Scaling uses the instance requirements of the Auto Scaling group to determine whether a new EC2 instance type can be used.</p>",
  },
)

export type LaunchTemplateOverrides = Static<typeof LaunchTemplateOverridesSchema>

export const OverridesSchema = Type.Array(LaunchTemplateOverridesSchema, { ref: 'Overrides' })

export type Overrides = Static<typeof OverridesSchema>

export const LaunchTemplateSchema = Type.Object(
  {
    LaunchTemplateSpecification: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({ description: 'The launch template.' }),
      ]),
    ),
    Overrides: Type.Optional(
      Type.Intersect([
        OverridesSchema,
        Type.Any({
          description:
            'Any properties that you specify override the same properties in the launch template.',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchTemplate',
    description:
      'Use this structure to specify the launch templates and instance types (overrides) for a mixed instances policy.',
  },
)

export type LaunchTemplate = Static<typeof LaunchTemplateSchema>

export const OnDemandBaseCapacitySchema = Type.Integer({ ref: 'OnDemandBaseCapacity' })

export type OnDemandBaseCapacity = Static<typeof OnDemandBaseCapacitySchema>

export const OnDemandPercentageAboveBaseCapacitySchema = Type.Integer({
  ref: 'OnDemandPercentageAboveBaseCapacity',
})

export type OnDemandPercentageAboveBaseCapacity = Static<
  typeof OnDemandPercentageAboveBaseCapacitySchema
>

export const SpotInstancePoolsSchema = Type.Integer({ ref: 'SpotInstancePools' })

export type SpotInstancePools = Static<typeof SpotInstancePoolsSchema>

export const MixedInstanceSpotPriceSchema = Type.String({
  ref: 'MixedInstanceSpotPrice',
  minLength: 0,
  maxLength: 255,
})

export type MixedInstanceSpotPrice = Static<typeof MixedInstanceSpotPriceSchema>

export const InstancesDistributionSchema = Type.Object(
  {
    OnDemandAllocationStrategy: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            "<p>The allocation strategy to apply to your On-Demand Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>lowest-price</dt> <dd> <p>Uses price to determine which instance types are the highest priority, launching the lowest priced instance types within an Availability Zone first. This is the default value for Auto Scaling groups that specify <a>InstanceRequirements</a>. </p> </dd> <dt>prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling launches your highest priority instance types first. If all your On-Demand capacity cannot be fulfilled using your highest priority instance type, then Amazon EC2 Auto Scaling launches the remaining capacity using the second priority instance type, and so on. This is the default value for Auto Scaling groups that don't specify <a>InstanceRequirements</a> and cannot be used for groups that do.</p> </dd> </dl>",
        }),
      ]),
    ),
    OnDemandBaseCapacity: Type.Optional(
      Type.Intersect([
        OnDemandBaseCapacitySchema,
        Type.Any({
          description:
            "<p>The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand Instances. This base portion is launched first as your group scales.</p> <p>This number has the same unit of measurement as the group's desired capacity. If you change the default unit of measurement (number of instances) by specifying weighted capacity values in your launch template overrides list, or by changing the default desired capacity type setting of the group, you must specify this number using the same unit of measurement.</p> <p>Default: 0</p>",
        }),
      ]),
    ),
    OnDemandPercentageAboveBaseCapacity: Type.Optional(
      Type.Intersect([
        OnDemandPercentageAboveBaseCapacitySchema,
        Type.Any({
          description:
            '<p>Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity beyond <code>OnDemandBaseCapacity</code>. Expressed as a number (for example, 20 specifies 20% On-Demand Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used.</p> <p>Default: 100</p>',
        }),
      ]),
    ),
    SpotAllocationStrategy: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            '<p>The allocation strategy to apply to your Spot Instances when they are launched. Possible instance types are determined by the launch template overrides that you specify.</p> <p>The following lists the valid values:</p> <dl> <dt>capacity-optimized</dt> <dd> <p>Requests Spot Instances using pools that are optimally chosen based on the available Spot capacity. This strategy has the lowest risk of interruption. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>.</p> </dd> <dt>capacity-optimized-prioritized</dt> <dd> <p>You set the order of instance types for the launch template overrides from highest to lowest priority (from first to last in the list). Amazon EC2 Auto Scaling honors the instance type priorities on a best effort basis but optimizes for capacity first. Note that if the On-Demand allocation strategy is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity. This is not a valid value for Auto Scaling groups that specify <a>InstanceRequirements</a>.</p> </dd> <dt>lowest-price</dt> <dd> <p>Requests Spot Instances using the lowest priced pools within an Availability Zone, across the number of Spot pools that you specify for the <code>SpotInstancePools</code> property. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. This is the default value, but it might lead to high interruption rates because this strategy only considers instance price and not available capacity.</p> </dd> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price.</p> </dd> </dl>',
        }),
      ]),
    ),
    SpotInstancePools: Type.Optional(
      Type.Intersect([
        SpotInstancePoolsSchema,
        Type.Any({
          description:
            '<p>The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools are determined from the different instance types in the overrides. Valid only when the <code>SpotAllocationStrategy</code> is <code>lowest-price</code>. Value must be in the range of 1–20.</p> <p>Default: 2</p>',
        }),
      ]),
    ),
    SpotMaxPrice: Type.Optional(
      Type.Intersect([
        MixedInstanceSpotPriceSchema,
        Type.Any({
          description:
            '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. If your maximum price is lower than the Spot price for the instance types that you selected, your Spot Instances are not launched. We do not recommend specifying a maximum price because it can lead to increased interruptions. When Spot Instances launch, you pay the current Spot price. To remove a maximum price that you previously set, include the property but specify an empty string ("") for the value.</p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify one.</p> </important> <p>Valid Range: Minimum value of 0.001</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstancesDistribution',
    description:
      'Use this structure to specify the distribution of On-Demand Instances and Spot Instances and the allocation strategies used to fulfill On-Demand and Spot capacities for a mixed instances policy.',
  },
)

export type InstancesDistribution = Static<typeof InstancesDistributionSchema>

export const XmlStringMaxLen1600Schema = Type.String({
  ref: 'XmlStringMaxLen1600',
  minLength: 1,
  maxLength: 1600,
})

export type XmlStringMaxLen1600 = Static<typeof XmlStringMaxLen1600Schema>

export const AsciiStringMaxLen255Schema = Type.String({
  ref: 'AsciiStringMaxLen255',
  pattern: '[A-Za-z0-9\\-_\\/]+',
  minLength: 1,
  maxLength: 255,
})

export type AsciiStringMaxLen255 = Static<typeof AsciiStringMaxLen255Schema>

export const LifecycleTransitionSchema = Type.String({ ref: 'LifecycleTransition' })

export type LifecycleTransition = Static<typeof LifecycleTransitionSchema>

export const XmlStringMaxLen1023Schema = Type.String({
  ref: 'XmlStringMaxLen1023',
  minLength: 1,
  maxLength: 1023,
})

export type XmlStringMaxLen1023 = Static<typeof XmlStringMaxLen1023Schema>

export const HeartbeatTimeoutSchema = Type.Integer({ ref: 'HeartbeatTimeout' })

export type HeartbeatTimeout = Static<typeof HeartbeatTimeoutSchema>

export const LifecycleActionResultSchema = Type.String({ ref: 'LifecycleActionResult' })

export type LifecycleActionResult = Static<typeof LifecycleActionResultSchema>

export const NotificationTargetResourceNameSchema = Type.String({
  ref: 'NotificationTargetResourceName',
  minLength: 0,
  maxLength: 255,
})

export type NotificationTargetResourceName = Static<typeof NotificationTargetResourceNameSchema>

export const LifecycleHookSpecificationSchema = Type.Object(
  {
    LifecycleHookName: Type.Intersect([
      AsciiStringMaxLen255Schema,
      Type.Any({ description: 'The name of the lifecycle hook.' }),
    ]),
    LifecycleTransition: Type.Intersect([
      LifecycleTransitionSchema,
      Type.Any({
        description:
          '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul>',
      }),
    ]),
    NotificationMetadata: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
        }),
      ]),
    ),
    HeartbeatTimeout: Type.Optional(
      Type.Intersect([
        HeartbeatTimeoutSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
        }),
      ]),
    ),
    DefaultResult: Type.Optional(
      Type.Intersect([
        LifecycleActionResultSchema,
        Type.Any({
          description:
            '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
        }),
      ]),
    ),
    NotificationTargetARN: Type.Optional(
      Type.Intersect([
        NotificationTargetResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook. You can specify an Amazon SNS topic or an Amazon SQS queue.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target. For information about creating this role, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/prepare-for-lifecycle-notifications.html#lifecycle-hook-notification-target">Configure a notification target for a lifecycle hook</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'LifecycleHookSpecification',
    description:
      '<p>Describes information used to specify a lifecycle hook for an Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html">Amazon EC2 Auto Scaling lifecycle hooks</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type LifecycleHookSpecification = Static<typeof LifecycleHookSpecificationSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const PropagateAtLaunchSchema = Type.Boolean({ ref: 'PropagateAtLaunch' })

export type PropagateAtLaunch = Static<typeof PropagateAtLaunchSchema>

export const TagSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
        }),
      ]),
    ),
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })]),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The tag value.' })]),
    ),
    PropagateAtLaunch: Type.Optional(
      Type.Intersect([
        PropagateAtLaunchSchema,
        Type.Any({
          description:
            'Determines whether the tag is added to new instances as they are launched in the group.',
        }),
      ]),
    ),
  },
  { ref: 'Tag', description: 'Describes a tag for an Auto Scaling group.' },
)

export type Tag = Static<typeof TagSchema>

export const BlockDeviceEbsVolumeSizeSchema = Type.Integer({
  ref: 'BlockDeviceEbsVolumeSize',
  minimum: 1,
  maximum: 16384,
})

export type BlockDeviceEbsVolumeSize = Static<typeof BlockDeviceEbsVolumeSizeSchema>

export const BlockDeviceEbsVolumeTypeSchema = Type.String({
  ref: 'BlockDeviceEbsVolumeType',
  minLength: 1,
  maxLength: 255,
})

export type BlockDeviceEbsVolumeType = Static<typeof BlockDeviceEbsVolumeTypeSchema>

export const BlockDeviceEbsDeleteOnTerminationSchema = Type.Boolean({
  ref: 'BlockDeviceEbsDeleteOnTermination',
})

export type BlockDeviceEbsDeleteOnTermination = Static<
  typeof BlockDeviceEbsDeleteOnTerminationSchema
>

export const BlockDeviceEbsIopsSchema = Type.Integer({
  ref: 'BlockDeviceEbsIops',
  minimum: 100,
  maximum: 20000,
})

export type BlockDeviceEbsIops = Static<typeof BlockDeviceEbsIopsSchema>

export const BlockDeviceEbsEncryptedSchema = Type.Boolean({ ref: 'BlockDeviceEbsEncrypted' })

export type BlockDeviceEbsEncrypted = Static<typeof BlockDeviceEbsEncryptedSchema>

export const BlockDeviceEbsThroughputSchema = Type.Integer({
  ref: 'BlockDeviceEbsThroughput',
  minimum: 125,
  maximum: 1000,
})

export type BlockDeviceEbsThroughput = Static<typeof BlockDeviceEbsThroughputSchema>

export const EbsSchema = Type.Object(
  {
    SnapshotId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The snapshot ID of the volume to use.</p> <p>You must specify either a <code>VolumeSize</code> or a <code>SnapshotId</code>.</p>',
        }),
      ]),
    ),
    VolumeSize: Type.Optional(
      Type.Intersect([
        BlockDeviceEbsVolumeSizeSchema,
        Type.Any({
          description:
            '<p>The volume size, in GiBs. The following are the supported volumes sizes for each volume type: </p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1-16,384</p> </li> <li> <p> <code>io1</code>: 4-16,384</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125-16,384</p> </li> <li> <p> <code>standard</code>: 1-1,024</p> </li> </ul> <p>You must specify either a <code>SnapshotId</code> or a <code>VolumeSize</code>. If you specify both <code>SnapshotId</code> and <code>VolumeSize</code>, the volume size must be equal or greater than the size of the snapshot.</p>',
        }),
      ]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        BlockDeviceEbsVolumeTypeSchema,
        Type.Any({
          description:
            '<p>The volume type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSVolumeTypes.html">Amazon EBS volume types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>Valid values: <code>standard</code> | <code>io1</code> | <code>gp2</code> | <code>st1</code> | <code>sc1</code> | <code>gp3</code> </p>',
        }),
      ]),
    ),
    DeleteOnTermination: Type.Optional(
      Type.Intersect([
        BlockDeviceEbsDeleteOnTerminationSchema,
        Type.Any({
          description:
            'Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling, the default value is <code>true</code>.',
        }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        BlockDeviceEbsIopsSchema,
        Type.Any({
          description:
            '<p>The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For <code>gp3</code> and <code>io1</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting. </p> <p>The following are the supported values for each volume type: </p> <ul> <li> <p> <code>gp3</code>: 3,000-16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100-64,000 IOPS</p> </li> </ul> <p>For <code>io1</code> volumes, we guarantee 64,000 IOPS only for <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances">Instances built on the Nitro System</a>. Other instance families guarantee performance up to 32,000 IOPS. </p> <p> <code>Iops</code> is supported when the volume type is <code>gp3</code> or <code>io1</code> and required only when the volume type is <code>io1</code>. (Not used with <code>standard</code>, <code>gp2</code>, <code>st1</code>, or <code>sc1</code> volumes.) </p>',
        }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        BlockDeviceEbsEncryptedSchema,
        Type.Any({
          description:
            '<p>Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>. If your AMI uses encrypted volumes, you can also only launch it on supported instance types.</p> <note> <p>If you are creating a volume from a snapshot, you cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS key ID when using a launch configuration.</p> <p>If you enable encryption by default, the EBS volumes that you create are always encrypted, either using the Amazon Web Services managed KMS key or a customer-managed KMS key, regardless of whether the snapshot was encrypted. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-data-protection.html#encryption">Use Amazon Web Services KMS keys to encrypt Amazon EBS volumes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    Throughput: Type.Optional(
      Type.Intersect([
        BlockDeviceEbsThroughputSchema,
        Type.Any({
          description: 'The throughput (MiBps) to provision for a <code>gp3</code> volume.',
        }),
      ]),
    ),
  },
  {
    ref: 'Ebs',
    description:
      'Describes information used to set up an Amazon EBS volume specified in a block device mapping.',
  },
)

export type Ebs = Static<typeof EbsSchema>

export const NoDeviceSchema = Type.Boolean({ ref: 'NoDevice' })

export type NoDevice = Static<typeof NoDeviceSchema>

export const BlockDeviceMappingSchema = Type.Object(
  {
    VirtualName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The name of the instance store volume (virtual device) to attach to an instance at launch. The name must be in the form ephemeral<i>X</i> where <i>X</i> is a number starting from zero (0), for example, <code>ephemeral0</code>.',
        }),
      ]),
    ),
    DeviceName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          '<p>The device name assigned to the volume (for example, <code>/dev/sdh</code> or <code>xvdh</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html">Device naming on Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>To define a block device mapping, set the device name and exactly one of the following properties: <code>Ebs</code>, <code>NoDevice</code>, or <code>VirtualName</code>.</p> </note>',
      }),
    ]),
    Ebs: Type.Optional(
      Type.Intersect([
        EbsSchema,
        Type.Any({ description: 'Information to attach an EBS volume to an instance at launch.' }),
      ]),
    ),
    NoDevice: Type.Optional(
      Type.Intersect([
        NoDeviceSchema,
        Type.Any({
          description:
            '<p>Setting this value to <code>true</code> prevents a volume that is included in the block device mapping of the AMI from being mapped to the specified device name at launch.</p> <p>If <code>NoDevice</code> is <code>true</code> for the root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling launches replacement instances.</p>',
        }),
      ]),
    ),
  },
  { ref: 'BlockDeviceMapping', description: 'Describes a block device mapping.' },
)

export type BlockDeviceMapping = Static<typeof BlockDeviceMappingSchema>

export const MonitoringEnabledSchema = Type.Boolean({ ref: 'MonitoringEnabled' })

export type MonitoringEnabled = Static<typeof MonitoringEnabledSchema>

export const InstanceMetadataHttpTokensStateSchema = Type.Union(
  [Type.Literal('optional'), Type.Literal('required')],
  { ref: 'InstanceMetadataHttpTokensState' },
)

export type InstanceMetadataHttpTokensState = Static<typeof InstanceMetadataHttpTokensStateSchema>

export const InstanceMetadataHttpPutResponseHopLimitSchema = Type.Integer({
  ref: 'InstanceMetadataHttpPutResponseHopLimit',
  minimum: 1,
  maximum: 64,
})

export type InstanceMetadataHttpPutResponseHopLimit = Static<
  typeof InstanceMetadataHttpPutResponseHopLimitSchema
>

export const InstanceMetadataEndpointStateSchema = Type.Union(
  [Type.Literal('disabled'), Type.Literal('enabled')],
  { ref: 'InstanceMetadataEndpointState' },
)

export type InstanceMetadataEndpointState = Static<typeof InstanceMetadataEndpointStateSchema>

export const ResourceInUseFaultSchema = Type.Any({ ref: 'ResourceInUseFault' })

export type ResourceInUseFault = Static<typeof ResourceInUseFaultSchema>

export const ScalingActivityInProgressFaultSchema = Type.Any({
  ref: 'ScalingActivityInProgressFault',
})

export type ScalingActivityInProgressFault = Static<typeof ScalingActivityInProgressFaultSchema>

export const DeleteLifecycleHookAnswerSchema = Type.Object({}, { ref: 'DeleteLifecycleHookAnswer' })

export type DeleteLifecycleHookAnswer = Static<typeof DeleteLifecycleHookAnswerSchema>

export const DeleteWarmPoolAnswerSchema = Type.Object({}, { ref: 'DeleteWarmPoolAnswer' })

export type DeleteWarmPoolAnswer = Static<typeof DeleteWarmPoolAnswerSchema>

export const MaxNumberOfAutoScalingGroupsSchema = Type.Integer({
  ref: 'MaxNumberOfAutoScalingGroups',
})

export type MaxNumberOfAutoScalingGroups = Static<typeof MaxNumberOfAutoScalingGroupsSchema>

export const MaxNumberOfLaunchConfigurationsSchema = Type.Integer({
  ref: 'MaxNumberOfLaunchConfigurations',
})

export type MaxNumberOfLaunchConfigurations = Static<typeof MaxNumberOfLaunchConfigurationsSchema>

export const NumberOfAutoScalingGroupsSchema = Type.Integer({ ref: 'NumberOfAutoScalingGroups' })

export type NumberOfAutoScalingGroups = Static<typeof NumberOfAutoScalingGroupsSchema>

export const NumberOfLaunchConfigurationsSchema = Type.Integer({
  ref: 'NumberOfLaunchConfigurations',
})

export type NumberOfLaunchConfigurations = Static<typeof NumberOfLaunchConfigurationsSchema>

export const DescribeAccountLimitsAnswerSchema = Type.Object(
  {
    MaxNumberOfAutoScalingGroups: Type.Optional(
      Type.Intersect([
        MaxNumberOfAutoScalingGroupsSchema,
        Type.Any({
          description:
            'The maximum number of groups allowed for your account. The default is 200 groups per Region.',
        }),
      ]),
    ),
    MaxNumberOfLaunchConfigurations: Type.Optional(
      Type.Intersect([
        MaxNumberOfLaunchConfigurationsSchema,
        Type.Any({
          description:
            'The maximum number of launch configurations allowed for your account. The default is 200 launch configurations per Region.',
        }),
      ]),
    ),
    NumberOfAutoScalingGroups: Type.Optional(
      Type.Intersect([
        NumberOfAutoScalingGroupsSchema,
        Type.Any({ description: 'The current number of groups for your account.' }),
      ]),
    ),
    NumberOfLaunchConfigurations: Type.Optional(
      Type.Intersect([
        NumberOfLaunchConfigurationsSchema,
        Type.Any({ description: 'The current number of launch configurations for your account.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeAccountLimitsAnswer',
    examples: [
      {
        MaxNumberOfAutoScalingGroups: 20,
        MaxNumberOfLaunchConfigurations: 100,
        NumberOfAutoScalingGroups: 3,
        NumberOfLaunchConfigurations: 5,
      },
    ],
  },
)

export type DescribeAccountLimitsAnswer = Static<typeof DescribeAccountLimitsAnswerSchema>

export const AdjustmentTypeSchema = Type.Object(
  {
    AdjustmentType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The policy adjustment type. The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
        }),
      ]),
    ),
  },
  { ref: 'AdjustmentType', description: 'Describes a policy adjustment type.' },
)

export type AdjustmentType = Static<typeof AdjustmentTypeSchema>

export const AdjustmentTypesSchema = Type.Array(AdjustmentTypeSchema, { ref: 'AdjustmentTypes' })

export type AdjustmentTypes = Static<typeof AdjustmentTypesSchema>

export const DescribeAdjustmentTypesAnswerSchema = Type.Object(
  {
    AdjustmentTypes: Type.Optional(
      Type.Intersect([
        AdjustmentTypesSchema,
        Type.Any({ description: 'The policy adjustment types.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeAdjustmentTypesAnswer',
    examples: [
      {
        AdjustmentTypes: [
          { AdjustmentType: 'ChangeInCapacity' },
          { AdjustmentType: 'ExactCapcity' },
          { AdjustmentType: 'PercentChangeInCapacity' },
        ],
      },
    ],
  },
)

export type DescribeAdjustmentTypesAnswer = Static<typeof DescribeAdjustmentTypesAnswerSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  minLength: 1,
  maxLength: 1600,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const MixedInstancesPolicySchema = Type.Object(
  {
    LaunchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSchema,
        Type.Any({
          description:
            'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
        }),
      ]),
    ),
    InstancesDistribution: Type.Optional(
      Type.Intersect([
        InstancesDistributionSchema,
        Type.Any({ description: 'The instances distribution.' }),
      ]),
    ),
  },
  {
    ref: 'MixedInstancesPolicy',
    description:
      '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type MixedInstancesPolicy = Static<typeof MixedInstancesPolicySchema>

export const AutoScalingGroupPredictedCapacitySchema = Type.Integer({
  ref: 'AutoScalingGroupPredictedCapacity',
})

export type AutoScalingGroupPredictedCapacity = Static<
  typeof AutoScalingGroupPredictedCapacitySchema
>

export const CooldownSchema = Type.Integer({ ref: 'Cooldown' })

export type Cooldown = Static<typeof CooldownSchema>

export const AvailabilityZonesSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'AvailabilityZones',
})

export type AvailabilityZones = Static<typeof AvailabilityZonesSchema>

export const LoadBalancerNamesSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'LoadBalancerNames',
})

export type LoadBalancerNames = Static<typeof LoadBalancerNamesSchema>

export const TargetGroupARNsSchema = Type.Array(XmlStringMaxLen511Schema, {
  ref: 'TargetGroupARNs',
})

export type TargetGroupARNs = Static<typeof TargetGroupARNsSchema>

export const HealthCheckGracePeriodSchema = Type.Integer({ ref: 'HealthCheckGracePeriod' })

export type HealthCheckGracePeriod = Static<typeof HealthCheckGracePeriodSchema>

export const LifecycleStateSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Pending:Wait'),
    Type.Literal('Pending:Proceed'),
    Type.Literal('Quarantined'),
    Type.Literal('InService'),
    Type.Literal('Terminating'),
    Type.Literal('Terminating:Wait'),
    Type.Literal('Terminating:Proceed'),
    Type.Literal('Terminated'),
    Type.Literal('Detaching'),
    Type.Literal('Detached'),
    Type.Literal('EnteringStandby'),
    Type.Literal('Standby'),
    Type.Literal('Warmed:Pending'),
    Type.Literal('Warmed:Pending:Wait'),
    Type.Literal('Warmed:Pending:Proceed'),
    Type.Literal('Warmed:Terminating'),
    Type.Literal('Warmed:Terminating:Wait'),
    Type.Literal('Warmed:Terminating:Proceed'),
    Type.Literal('Warmed:Terminated'),
    Type.Literal('Warmed:Stopped'),
    Type.Literal('Warmed:Running'),
    Type.Literal('Warmed:Hibernated'),
  ],
  { ref: 'LifecycleState' },
)

export type LifecycleState = Static<typeof LifecycleStateSchema>

export const InstanceProtectedSchema = Type.Boolean({ ref: 'InstanceProtected' })

export type InstanceProtected = Static<typeof InstanceProtectedSchema>

export const InstanceSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      XmlStringMaxLen19Schema,
      Type.Any({ description: 'The ID of the instance.' }),
    ]),
    InstanceType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The instance type of the EC2 instance.' }),
      ]),
    ),
    AvailabilityZone: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The Availability Zone in which the instance is running.' }),
    ]),
    LifecycleState: Type.Intersect([
      LifecycleStateSchema,
      Type.Any({
        description:
          'A description of the current lifecycle state. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. ',
      }),
    ]),
    HealthStatus: Type.Intersect([
      XmlStringMaxLen32Schema,
      Type.Any({
        description:
          'The last reported health status of the instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and that Amazon EC2 Auto Scaling should terminate and replace it.',
      }),
    ]),
    LaunchConfigurationName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The launch configuration associated with the instance.' }),
      ]),
    ),
    LaunchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({ description: 'The launch template for the instance.' }),
      ]),
    ),
    ProtectedFromScaleIn: Type.Intersect([
      InstanceProtectedSchema,
      Type.Any({
        description:
          'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
      }),
    ]),
    WeightedCapacity: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen32Schema,
        Type.Any({
          description:
            '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Instance', description: 'Describes an EC2 instance.' },
)

export type Instance = Static<typeof InstanceSchema>

export const InstancesSchema = Type.Array(InstanceSchema, { ref: 'Instances' })

export type Instances = Static<typeof InstancesSchema>

export const SuspendedProcessSchema = Type.Object(
  {
    ProcessName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the suspended process.' }),
      ]),
    ),
    SuspensionReason: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The reason that the process was suspended.' }),
      ]),
    ),
  },
  {
    ref: 'SuspendedProcess',
    description:
      '<p>Describes an auto scaling process that has been suspended.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type SuspendedProcess = Static<typeof SuspendedProcessSchema>

export const SuspendedProcessesSchema = Type.Array(SuspendedProcessSchema, {
  ref: 'SuspendedProcesses',
})

export type SuspendedProcesses = Static<typeof SuspendedProcessesSchema>

export const XmlStringMaxLen2047Schema = Type.String({
  ref: 'XmlStringMaxLen2047',
  minLength: 1,
  maxLength: 2047,
})

export type XmlStringMaxLen2047 = Static<typeof XmlStringMaxLen2047Schema>

export const EnabledMetricSchema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    Granularity: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The granularity of the metric. The only valid value is <code>1Minute</code>.',
        }),
      ]),
    ),
  },
  { ref: 'EnabledMetric', description: 'Describes an enabled Auto Scaling group metric.' },
)

export type EnabledMetric = Static<typeof EnabledMetricSchema>

export const EnabledMetricsSchema = Type.Array(EnabledMetricSchema, { ref: 'EnabledMetrics' })

export type EnabledMetrics = Static<typeof EnabledMetricsSchema>

export const TagDescriptionSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([XmlStringSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
        }),
      ]),
    ),
    Key: Type.Optional(Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })])),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The tag value.' })]),
    ),
    PropagateAtLaunch: Type.Optional(
      Type.Intersect([
        PropagateAtLaunchSchema,
        Type.Any({
          description:
            'Determines whether the tag is added to new instances as they are launched in the group.',
        }),
      ]),
    ),
  },
  { ref: 'TagDescription', description: 'Describes a tag for an Auto Scaling group.' },
)

export type TagDescription = Static<typeof TagDescriptionSchema>

export const TagDescriptionListSchema = Type.Array(TagDescriptionSchema, {
  ref: 'TagDescriptionList',
})

export type TagDescriptionList = Static<typeof TagDescriptionListSchema>

export const TerminationPoliciesSchema = Type.Array(XmlStringMaxLen1600Schema, {
  ref: 'TerminationPolicies',
})

export type TerminationPolicies = Static<typeof TerminationPoliciesSchema>

export const MaxInstanceLifetimeSchema = Type.Integer({ ref: 'MaxInstanceLifetime' })

export type MaxInstanceLifetime = Static<typeof MaxInstanceLifetimeSchema>

export const CapacityRebalanceEnabledSchema = Type.Boolean({ ref: 'CapacityRebalanceEnabled' })

export type CapacityRebalanceEnabled = Static<typeof CapacityRebalanceEnabledSchema>

export const MaxGroupPreparedCapacitySchema = Type.Integer({
  ref: 'MaxGroupPreparedCapacity',
  minimum: -1,
})

export type MaxGroupPreparedCapacity = Static<typeof MaxGroupPreparedCapacitySchema>

export const WarmPoolMinSizeSchema = Type.Integer({ ref: 'WarmPoolMinSize', minimum: 0 })

export type WarmPoolMinSize = Static<typeof WarmPoolMinSizeSchema>

export const WarmPoolStateSchema = Type.Union(
  [Type.Literal('Stopped'), Type.Literal('Running'), Type.Literal('Hibernated')],
  { ref: 'WarmPoolState' },
)

export type WarmPoolState = Static<typeof WarmPoolStateSchema>

export const WarmPoolStatusSchema = Type.Literal('PendingDelete', { ref: 'WarmPoolStatus' })

export type WarmPoolStatus = Static<typeof WarmPoolStatusSchema>

export const ReuseOnScaleInSchema = Type.Boolean({ ref: 'ReuseOnScaleIn' })

export type ReuseOnScaleIn = Static<typeof ReuseOnScaleInSchema>

export const InstanceReusePolicySchema = Type.Object(
  {
    ReuseOnScaleIn: Type.Optional(
      Type.Intersect([
        ReuseOnScaleInSchema,
        Type.Any({
          description:
            'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceReusePolicy',
    description:
      '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type InstanceReusePolicy = Static<typeof InstanceReusePolicySchema>

export const WarmPoolConfigurationSchema = Type.Object(
  {
    MaxGroupPreparedCapacity: Type.Optional(
      Type.Intersect([
        MaxGroupPreparedCapacitySchema,
        Type.Any({
          description:
            'The maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group.',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        WarmPoolMinSizeSchema,
        Type.Any({ description: 'The minimum number of instances to maintain in the warm pool.' }),
      ]),
    ),
    PoolState: Type.Optional(
      Type.Intersect([
        WarmPoolStateSchema,
        Type.Any({
          description:
            'The instance state to transition to after the lifecycle actions are complete.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        WarmPoolStatusSchema,
        Type.Any({ description: 'The status of a warm pool that is marked for deletion.' }),
      ]),
    ),
    InstanceReusePolicy: Type.Optional(
      Type.Intersect([
        InstanceReusePolicySchema,
        Type.Any({ description: 'The instance reuse policy.' }),
      ]),
    ),
  },
  { ref: 'WarmPoolConfiguration', description: 'Describes a warm pool configuration. ' },
)

export type WarmPoolConfiguration = Static<typeof WarmPoolConfigurationSchema>

export const WarmPoolSizeSchema = Type.Integer({ ref: 'WarmPoolSize' })

export type WarmPoolSize = Static<typeof WarmPoolSizeSchema>

export const ContextSchema = Type.String({ ref: 'Context' })

export type Context = Static<typeof ContextSchema>

export const DefaultInstanceWarmupSchema = Type.Integer({ ref: 'DefaultInstanceWarmup' })

export type DefaultInstanceWarmup = Static<typeof DefaultInstanceWarmupSchema>

export const TrafficSourcesSchema = Type.Array(TrafficSourceIdentifierSchema, {
  ref: 'TrafficSources',
})

export type TrafficSources = Static<typeof TrafficSourcesSchema>

export const AutoScalingGroupSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    AutoScalingGroupARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Auto Scaling group.' }),
      ]),
    ),
    LaunchConfigurationName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the associated launch configuration.' }),
      ]),
    ),
    LaunchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({ description: 'The launch template for the group.' }),
      ]),
    ),
    MixedInstancesPolicy: Type.Optional(
      Type.Intersect([
        MixedInstancesPolicySchema,
        Type.Any({ description: 'The mixed instances policy for the group.' }),
      ]),
    ),
    MinSize: Type.Intersect([
      AutoScalingGroupMinSizeSchema,
      Type.Any({ description: 'The minimum size of the group.' }),
    ]),
    MaxSize: Type.Intersect([
      AutoScalingGroupMaxSizeSchema,
      Type.Any({ description: 'The maximum size of the group.' }),
    ]),
    DesiredCapacity: Type.Intersect([
      AutoScalingGroupDesiredCapacitySchema,
      Type.Any({ description: 'The desired size of the group.' }),
    ]),
    PredictedCapacity: Type.Optional(
      Type.Intersect([
        AutoScalingGroupPredictedCapacitySchema,
        Type.Any({
          description:
            'The predicted capacity of the group when it has a predictive scaling policy.',
        }),
      ]),
    ),
    DefaultCooldown: Type.Intersect([
      CooldownSchema,
      Type.Any({ description: 'The duration of the default cooldown period, in seconds.' }),
    ]),
    AvailabilityZones: Type.Intersect([
      AvailabilityZonesSchema,
      Type.Any({ description: 'One or more Availability Zones for the group.' }),
    ]),
    LoadBalancerNames: Type.Optional(
      Type.Intersect([
        LoadBalancerNamesSchema,
        Type.Any({ description: 'One or more load balancers associated with the group.' }),
      ]),
    ),
    TargetGroupARNs: Type.Optional(
      Type.Intersect([
        TargetGroupARNsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARN) of the target groups for your load balancer.',
        }),
      ]),
    ),
    HealthCheckType: Type.Intersect([
      XmlStringMaxLen32Schema,
      Type.Any({
        description: 'A comma-separated value string of one or more health check types.',
      }),
    ]),
    HealthCheckGracePeriod: Type.Optional(
      Type.Intersect([
        HealthCheckGracePeriodSchema,
        Type.Any({ description: 'The duration of the health check grace period, in seconds.' }),
      ]),
    ),
    Instances: Type.Optional(
      Type.Intersect([
        InstancesSchema,
        Type.Any({ description: 'The EC2 instances associated with the group.' }),
      ]),
    ),
    CreatedTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({ description: 'The date and time the group was created.' }),
    ]),
    SuspendedProcesses: Type.Optional(
      Type.Intersect([
        SuspendedProcessesSchema,
        Type.Any({ description: 'The suspended processes associated with the group.' }),
      ]),
    ),
    PlacementGroup: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The name of the placement group into which to launch your instances, if any.',
        }),
      ]),
    ),
    VPCZoneIdentifier: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen2047Schema,
        Type.Any({ description: 'One or more subnet IDs, if applicable, separated by commas.' }),
      ]),
    ),
    EnabledMetrics: Type.Optional(
      Type.Intersect([
        EnabledMetricsSchema,
        Type.Any({ description: 'The metrics enabled for the group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The current state of the group when the <a>DeleteAutoScalingGroup</a> operation is in progress.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagDescriptionListSchema,
        Type.Any({ description: 'The tags for the group.' }),
      ]),
    ),
    TerminationPolicies: Type.Optional(
      Type.Intersect([
        TerminationPoliciesSchema,
        Type.Any({ description: 'The termination policies for the group.' }),
      ]),
    ),
    NewInstancesProtectedFromScaleIn: Type.Optional(
      Type.Intersect([
        InstanceProtectedSchema,
        Type.Any({
          description:
            'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in.',
        }),
      ]),
    ),
    ServiceLinkedRoleARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf.',
        }),
      ]),
    ),
    MaxInstanceLifetime: Type.Optional(
      Type.Intersect([
        MaxInstanceLifetimeSchema,
        Type.Any({
          description:
            '<p>The maximum amount of time, in seconds, that an instance can be in service.</p> <p>Valid Range: Minimum value of 0.</p>',
        }),
      ]),
    ),
    CapacityRebalance: Type.Optional(
      Type.Intersect([
        CapacityRebalanceEnabledSchema,
        Type.Any({ description: 'Indicates whether Capacity Rebalancing is enabled.' }),
      ]),
    ),
    WarmPoolConfiguration: Type.Optional(
      Type.Intersect([
        WarmPoolConfigurationSchema,
        Type.Any({ description: 'The warm pool for the group.' }),
      ]),
    ),
    WarmPoolSize: Type.Optional(
      Type.Intersect([
        WarmPoolSizeSchema,
        Type.Any({ description: 'The current size of the warm pool.' }),
      ]),
    ),
    Context: Type.Optional(Type.Intersect([ContextSchema, Type.Any({ description: 'Reserved.' })])),
    DesiredCapacityType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only.',
        }),
      ]),
    ),
    DefaultInstanceWarmup: Type.Optional(
      Type.Intersect([
        DefaultInstanceWarmupSchema,
        Type.Any({ description: 'The duration of the default instance warmup, in seconds.' }),
      ]),
    ),
    TrafficSources: Type.Optional(
      Type.Intersect([
        TrafficSourcesSchema,
        Type.Any({ description: 'The traffic sources associated with this Auto Scaling group.' }),
      ]),
    ),
  },
  { ref: 'AutoScalingGroup', description: 'Describes an Auto Scaling group.' },
)

export type AutoScalingGroup = Static<typeof AutoScalingGroupSchema>

export const AutoScalingGroupsSchema = Type.Array(AutoScalingGroupSchema, {
  ref: 'AutoScalingGroups',
})

export type AutoScalingGroups = Static<typeof AutoScalingGroupsSchema>

export const AutoScalingGroupsTypeSchema = Type.Object(
  {
    AutoScalingGroups: Type.Intersect([
      AutoScalingGroupsSchema,
      Type.Any({ description: 'The groups.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingGroupsType',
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
  },
)

export type AutoScalingGroupsType = Static<typeof AutoScalingGroupsTypeSchema>

export const ValuesSchema = Type.Array(XmlStringSchema, { ref: 'Values' })

export type Values = Static<typeof ValuesSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            "<p>The name of the filter.</p> <p>The valid values for <code>Name</code> depend on which API operation you're using with the filter (<a>DescribeAutoScalingGroups</a> or <a>DescribeTags</a>).</p> <p> <b>DescribeAutoScalingGroups</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>tag-key</code> - Accepts tag keys. The results only include information about the Auto Scaling groups associated with these tag keys. </p> </li> <li> <p> <code>tag-value</code> - Accepts tag values. The results only include information about the Auto Scaling groups associated with these tag values. </p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - Accepts the key/value combination of the tag. Use the tag key in the filter name and the tag value as the filter value. The results only include information about the Auto Scaling groups associated with the specified key/value combination. </p> </li> </ul> <p> <b>DescribeTags</b> </p> <p>Valid values for <code>Name</code> include the following: </p> <ul> <li> <p> <code>auto-scaling-group</code> - Accepts the names of Auto Scaling groups. The results only include information about the tags associated with these Auto Scaling groups. </p> </li> <li> <p> <code>key</code> - Accepts tag keys. The results only include information about the tags associated with these tag keys. </p> </li> <li> <p> <code>value</code> - Accepts tag values. The results only include information about the tags associated with these tag values. </p> </li> <li> <p> <code>propagate-at-launch</code> - Accepts a Boolean value, which specifies whether tags propagate to instances at launch. The results only include information about the tags associated with the specified Boolean value. </p> </li> </ul>",
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ValuesSchema,
        Type.Any({
          description:
            '<p>One or more filter values. Filter values are case-sensitive. </p> <p>If you specify multiple values for a filter, the values are automatically logically joined with an <code>OR</code>, and the request returns all results that match any of the specified values. For example, specify "tag:environment" for the filter name and "production,development" for the filter values to find Auto Scaling groups with the tag "environment=production" or "environment=development".</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      '<p>Describes a filter that is used to return a more specific list of results from a describe operation.</p> <p>If you specify multiple filters, the filters are automatically logically joined with an <code>AND</code>, and the request returns only the results that match all of the specified filters. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type Filter = Static<typeof FilterSchema>

export const InvalidNextTokenSchema = Type.Any({ ref: 'InvalidNextToken' })

export type InvalidNextToken = Static<typeof InvalidNextTokenSchema>

export const AutoScalingInstanceDetailsSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      XmlStringMaxLen19Schema,
      Type.Any({ description: 'The ID of the instance.' }),
    ]),
    InstanceType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The instance type of the EC2 instance.' }),
      ]),
    ),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group for the instance.' }),
    ]),
    AvailabilityZone: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The Availability Zone for the instance.' }),
    ]),
    LifecycleState: Type.Intersect([
      XmlStringMaxLen32Schema,
      Type.Any({
        description:
          '<p>The lifecycle state for the instance. The <code>Quarantined</code> state is not used. For information about lifecycle states, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroupLifecycle.html">Instance lifecycle</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. </p> <p>Valid values: <code>Pending</code> | <code>Pending:Wait</code> | <code>Pending:Proceed</code> | <code>Quarantined</code> | <code>InService</code> | <code>Terminating</code> | <code>Terminating:Wait</code> | <code>Terminating:Proceed</code> | <code>Terminated</code> | <code>Detaching</code> | <code>Detached</code> | <code>EnteringStandby</code> | <code>Standby</code> | <code>Warmed:Pending</code> | <code>Warmed:Pending:Wait</code> | <code>Warmed:Pending:Proceed</code> | <code>Warmed:Terminating</code> | <code>Warmed:Terminating:Wait</code> | <code>Warmed:Terminating:Proceed</code> | <code>Warmed:Terminated</code> | <code>Warmed:Stopped</code> | <code>Warmed:Running</code> </p>',
      }),
    ]),
    HealthStatus: Type.Intersect([
      XmlStringMaxLen32Schema,
      Type.Any({
        description:
          'The last reported health status of this instance. <code>Healthy</code> means that the instance is healthy and should remain in service. <code>Unhealthy</code> means that the instance is unhealthy and Amazon EC2 Auto Scaling should terminate and replace it.',
      }),
    ]),
    LaunchConfigurationName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The launch configuration used to launch the instance. This value is not available if you attached the instance to the Auto Scaling group.',
        }),
      ]),
    ),
    LaunchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({ description: 'The launch template for the instance.' }),
      ]),
    ),
    ProtectedFromScaleIn: Type.Intersect([
      InstanceProtectedSchema,
      Type.Any({
        description:
          'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
      }),
    ]),
    WeightedCapacity: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen32Schema,
        Type.Any({
          description:
            '<p>The number of capacity units contributed by the instance based on its instance type.</p> <p>Valid Range: Minimum value of 1. Maximum value of 999.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingInstanceDetails',
    description: 'Describes an EC2 instance associated with an Auto Scaling group.',
  },
)

export type AutoScalingInstanceDetails = Static<typeof AutoScalingInstanceDetailsSchema>

export const AutoScalingInstancesSchema = Type.Array(AutoScalingInstanceDetailsSchema, {
  ref: 'AutoScalingInstances',
})

export type AutoScalingInstances = Static<typeof AutoScalingInstancesSchema>

export const AutoScalingInstancesTypeSchema = Type.Object(
  {
    AutoScalingInstances: Type.Optional(
      Type.Intersect([AutoScalingInstancesSchema, Type.Any({ description: 'The instances.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingInstancesType',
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
  },
)

export type AutoScalingInstancesType = Static<typeof AutoScalingInstancesTypeSchema>

export const AutoScalingNotificationTypesSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'AutoScalingNotificationTypes',
})

export type AutoScalingNotificationTypes = Static<typeof AutoScalingNotificationTypesSchema>

export const DescribeAutoScalingNotificationTypesAnswerSchema = Type.Object(
  {
    AutoScalingNotificationTypes: Type.Optional(
      Type.Intersect([
        AutoScalingNotificationTypesSchema,
        Type.Any({ description: 'The notification types.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeAutoScalingNotificationTypesAnswer',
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
  },
)

export type DescribeAutoScalingNotificationTypesAnswer = Static<
  typeof DescribeAutoScalingNotificationTypesAnswerSchema
>

export const InstanceRefreshStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('InProgress'),
    Type.Literal('Successful'),
    Type.Literal('Failed'),
    Type.Literal('Cancelling'),
    Type.Literal('Cancelled'),
    Type.Literal('RollbackInProgress'),
    Type.Literal('RollbackFailed'),
    Type.Literal('RollbackSuccessful'),
  ],
  { ref: 'InstanceRefreshStatus' },
)

export type InstanceRefreshStatus = Static<typeof InstanceRefreshStatusSchema>

export const IntPercentSchema = Type.Integer({ ref: 'IntPercent', minimum: 0, maximum: 100 })

export type IntPercent = Static<typeof IntPercentSchema>

export const InstancesToUpdateSchema = Type.Integer({ ref: 'InstancesToUpdate', minimum: 0 })

export type InstancesToUpdate = Static<typeof InstancesToUpdateSchema>

export const InstanceRefreshLivePoolProgressSchema = Type.Object(
  {
    PercentageComplete: Type.Optional(
      Type.Intersect([
        IntPercentSchema,
        Type.Any({
          description:
            "The percentage of instances in the Auto Scaling group that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
        }),
      ]),
    ),
    InstancesToUpdate: Type.Optional(
      Type.Intersect([
        InstancesToUpdateSchema,
        Type.Any({ description: 'The number of instances remaining to update.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceRefreshLivePoolProgress',
    description: 'Reports progress on replacing instances that are in the Auto Scaling group.',
  },
)

export type InstanceRefreshLivePoolProgress = Static<typeof InstanceRefreshLivePoolProgressSchema>

export const InstanceRefreshWarmPoolProgressSchema = Type.Object(
  {
    PercentageComplete: Type.Optional(
      Type.Intersect([
        IntPercentSchema,
        Type.Any({
          description:
            "The percentage of instances in the warm pool that have been replaced. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.",
        }),
      ]),
    ),
    InstancesToUpdate: Type.Optional(
      Type.Intersect([
        InstancesToUpdateSchema,
        Type.Any({ description: 'The number of instances remaining to update.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceRefreshWarmPoolProgress',
    description: 'Reports progress on replacing instances that are in the warm pool.',
  },
)

export type InstanceRefreshWarmPoolProgress = Static<typeof InstanceRefreshWarmPoolProgressSchema>

export const InstanceRefreshProgressDetailsSchema = Type.Object(
  {
    LivePoolProgress: Type.Optional(
      Type.Intersect([
        InstanceRefreshLivePoolProgressSchema,
        Type.Any({
          description:
            'Reports progress on replacing instances that are in the Auto Scaling group.',
        }),
      ]),
    ),
    WarmPoolProgress: Type.Optional(
      Type.Intersect([
        InstanceRefreshWarmPoolProgressSchema,
        Type.Any({
          description: 'Reports progress on replacing instances that are in the warm pool.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceRefreshProgressDetails',
    description:
      'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
  },
)

export type InstanceRefreshProgressDetails = Static<typeof InstanceRefreshProgressDetailsSchema>

export const RefreshInstanceWarmupSchema = Type.Integer({
  ref: 'RefreshInstanceWarmup',
  minimum: 0,
})

export type RefreshInstanceWarmup = Static<typeof RefreshInstanceWarmupSchema>

export const NonZeroIntPercentSchema = Type.Integer({
  ref: 'NonZeroIntPercent',
  minimum: 1,
  maximum: 100,
})

export type NonZeroIntPercent = Static<typeof NonZeroIntPercentSchema>

export const CheckpointPercentagesSchema = Type.Array(NonZeroIntPercentSchema, {
  ref: 'CheckpointPercentages',
})

export type CheckpointPercentages = Static<typeof CheckpointPercentagesSchema>

export const CheckpointDelaySchema = Type.Integer({
  ref: 'CheckpointDelay',
  minimum: 0,
  maximum: 172800,
})

export type CheckpointDelay = Static<typeof CheckpointDelaySchema>

export const SkipMatchingSchema = Type.Boolean({ ref: 'SkipMatching' })

export type SkipMatching = Static<typeof SkipMatchingSchema>

export const AutoRollbackSchema = Type.Boolean({ ref: 'AutoRollback' })

export type AutoRollback = Static<typeof AutoRollbackSchema>

export const ScaleInProtectedInstancesSchema = Type.Union(
  [Type.Literal('Refresh'), Type.Literal('Ignore'), Type.Literal('Wait')],
  { ref: 'ScaleInProtectedInstances' },
)

export type ScaleInProtectedInstances = Static<typeof ScaleInProtectedInstancesSchema>

export const StandbyInstancesSchema = Type.Union(
  [Type.Literal('Terminate'), Type.Literal('Ignore'), Type.Literal('Wait')],
  { ref: 'StandbyInstances' },
)

export type StandbyInstances = Static<typeof StandbyInstancesSchema>

export const AlarmListSchema = Type.Array(XmlStringMaxLen255Schema, { ref: 'AlarmList' })

export type AlarmList = Static<typeof AlarmListSchema>

export const AlarmSpecificationSchema = Type.Object(
  {
    Alarms: Type.Optional(
      Type.Intersect([
        AlarmListSchema,
        Type.Any({
          description:
            'The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify up to 10 alarms.',
        }),
      ]),
    ),
  },
  {
    ref: 'AlarmSpecification',
    description: 'Specifies the CloudWatch alarm specification to use in an instance refresh.',
  },
)

export type AlarmSpecification = Static<typeof AlarmSpecificationSchema>

export const RefreshPreferencesSchema = Type.Object(
  {
    MinHealthyPercentage: Type.Optional(
      Type.Intersect([
        IntPercentSchema,
        Type.Any({
          description:
            "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
        }),
      ]),
    ),
    InstanceWarmup: Type.Optional(
      Type.Intersect([
        RefreshInstanceWarmupSchema,
        Type.Any({
          description:
            '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
        }),
      ]),
    ),
    CheckpointPercentages: Type.Optional(
      Type.Intersect([
        CheckpointPercentagesSchema,
        Type.Any({
          description:
            '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    CheckpointDelay: Type.Optional(
      Type.Intersect([
        CheckpointDelaySchema,
        Type.Any({
          description:
            '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
        }),
      ]),
    ),
    SkipMatching: Type.Optional(
      Type.Intersect([
        SkipMatchingSchema,
        Type.Any({
          description:
            '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    AutoRollback: Type.Optional(
      Type.Intersect([
        AutoRollbackSchema,
        Type.Any({
          description:
            '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    ScaleInProtectedInstances: Type.Optional(
      Type.Intersect([
        ScaleInProtectedInstancesSchema,
        Type.Any({
          description:
            '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
        }),
      ]),
    ),
    StandbyInstances: Type.Optional(
      Type.Intersect([
        StandbyInstancesSchema,
        Type.Any({
          description:
            '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
        }),
      ]),
    ),
    AlarmSpecification: Type.Optional(
      Type.Intersect([
        AlarmSpecificationSchema,
        Type.Any({
          description:
            '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
        }),
      ]),
    ),
  },
  { ref: 'RefreshPreferences', description: 'Describes the preferences for an instance refresh.' },
)

export type RefreshPreferences = Static<typeof RefreshPreferencesSchema>

export const DesiredConfigurationSchema = Type.Object(
  {
    LaunchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    MixedInstancesPolicy: Type.Optional(
      Type.Intersect([
        MixedInstancesPolicySchema,
        Type.Any({
          description:
            '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DesiredConfiguration',
    description:
      '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
  },
)

export type DesiredConfiguration = Static<typeof DesiredConfigurationSchema>

export const RollbackDetailsSchema = Type.Object(
  {
    RollbackReason: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            'The reason for this instance refresh rollback (for example, whether a manual or automatic rollback was initiated).',
        }),
      ]),
    ),
    RollbackStartTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The date and time at which the rollback began.' }),
      ]),
    ),
    PercentageCompleteOnRollback: Type.Optional(
      Type.Intersect([
        IntPercentSchema,
        Type.Any({
          description:
            'Indicates the value of <code>PercentageComplete</code> at the time the rollback started.',
        }),
      ]),
    ),
    InstancesToUpdateOnRollback: Type.Optional(
      Type.Intersect([
        InstancesToUpdateSchema,
        Type.Any({
          description:
            'Indicates the value of <code>InstancesToUpdate</code> at the time the rollback started.',
        }),
      ]),
    ),
    ProgressDetailsOnRollback: Type.Optional(
      Type.Intersect([
        InstanceRefreshProgressDetailsSchema,
        Type.Any({
          description:
            'Reports progress on replacing instances in an Auto Scaling group that has a warm pool. This includes separate details for instances in the warm pool and instances in the Auto Scaling group (the live pool).',
        }),
      ]),
    ),
  },
  { ref: 'RollbackDetails', description: 'Details about an instance refresh rollback.' },
)

export type RollbackDetails = Static<typeof RollbackDetailsSchema>

export const InstanceRefreshSchema = Type.Object(
  {
    InstanceRefreshId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The instance refresh ID.' }),
      ]),
    ),
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InstanceRefreshStatusSchema,
        Type.Any({
          description:
            '<p>The current status for the instance refresh operation:</p> <ul> <li> <p> <code>Pending</code> - The request was created, but the instance refresh has not started.</p> </li> <li> <p> <code>InProgress</code> - An instance refresh is in progress.</p> </li> <li> <p> <code>Successful</code> - An instance refresh completed successfully.</p> </li> <li> <p> <code>Failed</code> - An instance refresh failed to complete. You can troubleshoot using the status reason and the scaling activities. </p> </li> <li> <p> <code>Cancelling</code> - An ongoing instance refresh is being cancelled.</p> </li> <li> <p> <code>Cancelled</code> - The instance refresh is cancelled. </p> </li> <li> <p> <code>RollbackInProgress</code> - An instance refresh is being rolled back.</p> </li> <li> <p> <code>RollbackFailed</code> - The rollback failed to complete. You can troubleshoot using the status reason and the scaling activities.</p> </li> <li> <p> <code>RollbackSuccessful</code> - The rollback completed successfully.</p> </li> </ul>',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description: 'The explanation for the specific status assigned to this operation.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The date and time at which the instance refresh began.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The date and time at which the instance refresh ended.' }),
      ]),
    ),
    PercentageComplete: Type.Optional(
      Type.Intersect([
        IntPercentSchema,
        Type.Any({
          description:
            "<p>The percentage of the instance refresh that is complete. For each instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's health status changes to healthy and the specified warm-up time passes, the instance is considered updated and is added to the percentage complete.</p> <note> <p> <code>PercentageComplete</code> does not include instances that are replaced during a rollback. This value gradually goes back down to zero during a rollback.</p> </note>",
        }),
      ]),
    ),
    InstancesToUpdate: Type.Optional(
      Type.Intersect([
        InstancesToUpdateSchema,
        Type.Any({
          description:
            "<p>The number of instances remaining to update before the instance refresh is complete.</p> <note> <p>If you roll back the instance refresh, <code>InstancesToUpdate</code> shows you the number of instances that were not yet updated by the instance refresh. Therefore, these instances don't need to be replaced as part of the rollback.</p> </note>",
        }),
      ]),
    ),
    ProgressDetails: Type.Optional(
      Type.Intersect([
        InstanceRefreshProgressDetailsSchema,
        Type.Any({
          description:
            'Additional progress details for an Auto Scaling group that has a warm pool.',
        }),
      ]),
    ),
    Preferences: Type.Optional(
      Type.Intersect([
        RefreshPreferencesSchema,
        Type.Any({ description: 'The preferences for an instance refresh.' }),
      ]),
    ),
    DesiredConfiguration: Type.Optional(
      Type.Intersect([
        DesiredConfigurationSchema,
        Type.Any({ description: 'Describes the desired configuration for the instance refresh.' }),
      ]),
    ),
    RollbackDetails: Type.Optional(
      Type.Intersect([RollbackDetailsSchema, Type.Any({ description: 'The rollback details.' })]),
    ),
  },
  {
    ref: 'InstanceRefresh',
    description: 'Describes an instance refresh for an Auto Scaling group. ',
  },
)

export type InstanceRefresh = Static<typeof InstanceRefreshSchema>

export const InstanceRefreshesSchema = Type.Array(InstanceRefreshSchema, {
  ref: 'InstanceRefreshes',
})

export type InstanceRefreshes = Static<typeof InstanceRefreshesSchema>

export const DescribeInstanceRefreshesAnswerSchema = Type.Object(
  {
    InstanceRefreshes: Type.Optional(
      Type.Intersect([
        InstanceRefreshesSchema,
        Type.Any({
          description:
            'The instance refreshes for the specified group, sorted by creation timestamp in descending order.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeInstanceRefreshesAnswer',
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
  },
)

export type DescribeInstanceRefreshesAnswer = Static<typeof DescribeInstanceRefreshesAnswerSchema>

export const SecurityGroupsSchema = Type.Array(XmlStringSchema, { ref: 'SecurityGroups' })

export type SecurityGroups = Static<typeof SecurityGroupsSchema>

export const ClassicLinkVPCSecurityGroupsSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'ClassicLinkVPCSecurityGroups',
})

export type ClassicLinkVPCSecurityGroups = Static<typeof ClassicLinkVPCSecurityGroupsSchema>

export const XmlStringUserDataSchema = Type.String({ ref: 'XmlStringUserData', maxLength: 21847 })

export type XmlStringUserData = Static<typeof XmlStringUserDataSchema>

export const BlockDeviceMappingsSchema = Type.Array(BlockDeviceMappingSchema, {
  ref: 'BlockDeviceMappings',
})

export type BlockDeviceMappings = Static<typeof BlockDeviceMappingsSchema>

export const InstanceMonitoringSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        MonitoringEnabledSchema,
        Type.Any({
          description:
            'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceMonitoring',
    description: 'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
  },
)

export type InstanceMonitoring = Static<typeof InstanceMonitoringSchema>

export const SpotPriceSchema = Type.String({ ref: 'SpotPrice', minLength: 1, maxLength: 255 })

export type SpotPrice = Static<typeof SpotPriceSchema>

export const EbsOptimizedSchema = Type.Boolean({ ref: 'EbsOptimized' })

export type EbsOptimized = Static<typeof EbsOptimizedSchema>

export const AssociatePublicIpAddressSchema = Type.Boolean({ ref: 'AssociatePublicIpAddress' })

export type AssociatePublicIpAddress = Static<typeof AssociatePublicIpAddressSchema>

export const InstanceMetadataOptionsSchema = Type.Object(
  {
    HttpTokens: Type.Optional(
      Type.Intersect([
        InstanceMetadataHttpTokensStateSchema,
        Type.Any({
          description:
            '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
        }),
      ]),
    ),
    HttpPutResponseHopLimit: Type.Optional(
      Type.Intersect([
        InstanceMetadataHttpPutResponseHopLimitSchema,
        Type.Any({
          description:
            '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
        }),
      ]),
    ),
    HttpEndpoint: Type.Optional(
      Type.Intersect([
        InstanceMetadataEndpointStateSchema,
        Type.Any({
          description:
            '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceMetadataOptions',
    description:
      'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
  },
)

export type InstanceMetadataOptions = Static<typeof InstanceMetadataOptionsSchema>

export const LaunchConfigurationSchema = Type.Object(
  {
    LaunchConfigurationName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the launch configuration.' }),
    ]),
    LaunchConfigurationARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the launch configuration.' }),
      ]),
    ),
    ImageId: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          'The ID of the Amazon Machine Image (AMI) to use to launch your EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Find a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
      }),
    ]),
    KeyName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The name of the key pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 Key Pairs</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p>',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description:
            'A list that contains the security groups to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
        }),
      ]),
    ),
    ClassicLinkVPCId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'Available for backward compatibility.' }),
      ]),
    ),
    ClassicLinkVPCSecurityGroups: Type.Optional(
      Type.Intersect([
        ClassicLinkVPCSecurityGroupsSchema,
        Type.Any({ description: 'Available for backward compatibility.' }),
      ]),
    ),
    UserData: Type.Optional(
      Type.Intersect([
        XmlStringUserDataSchema,
        Type.Any({
          description:
            'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
        }),
      ]),
    ),
    InstanceType: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          'The instance type for the instances. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
      }),
    ]),
    KernelId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The ID of the kernel associated with the AMI.' }),
      ]),
    ),
    RamdiskId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The ID of the RAM disk associated with the AMI.' }),
      ]),
    ),
    BlockDeviceMappings: Type.Optional(
      Type.Intersect([
        BlockDeviceMappingsSchema,
        Type.Any({
          description:
            'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block Device Mapping</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
      ]),
    ),
    InstanceMonitoring: Type.Optional(
      Type.Intersect([
        InstanceMonitoringSchema,
        Type.Any({
          description:
            '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    SpotPrice: Type.Optional(
      Type.Intersect([
        SpotPriceSchema,
        Type.Any({
          description:
            'The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-launch-spot-instances.html">Requesting Spot Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    IamInstanceProfile: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1600Schema,
        Type.Any({
          description:
            'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    CreatedTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({ description: 'The creation date and time for the launch configuration.' }),
    ]),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        EbsOptimizedSchema,
        Type.Any({
          description:
            'Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-Optimized Instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
      ]),
    ),
    AssociatePublicIpAddress: Type.Optional(
      Type.Intersect([
        AssociatePublicIpAddressSchema,
        Type.Any({
          description:
            'Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    PlacementTenancy: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen64Schema,
        Type.Any({
          description:
            '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    MetadataOptions: Type.Optional(
      Type.Intersect([
        InstanceMetadataOptionsSchema,
        Type.Any({
          description:
            'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'LaunchConfiguration', description: 'Describes a launch configuration.' },
)

export type LaunchConfiguration = Static<typeof LaunchConfigurationSchema>

export const LaunchConfigurationsSchema = Type.Array(LaunchConfigurationSchema, {
  ref: 'LaunchConfigurations',
})

export type LaunchConfigurations = Static<typeof LaunchConfigurationsSchema>

export const LaunchConfigurationsTypeSchema = Type.Object(
  {
    LaunchConfigurations: Type.Intersect([
      LaunchConfigurationsSchema,
      Type.Any({ description: 'The launch configurations.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchConfigurationsType',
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
  },
)

export type LaunchConfigurationsType = Static<typeof LaunchConfigurationsTypeSchema>

export const DescribeLifecycleHookTypesAnswerSchema = Type.Object(
  {
    LifecycleHookTypes: Type.Optional(
      Type.Intersect([
        AutoScalingNotificationTypesSchema,
        Type.Any({ description: 'The lifecycle hook types.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeLifecycleHookTypesAnswer',
    examples: [
      {
        LifecycleHookTypes: [
          'autoscaling:EC2_INSTANCE_LAUNCHING',
          'autoscaling:EC2_INSTANCE_TERMINATING',
        ],
      },
    ],
  },
)

export type DescribeLifecycleHookTypesAnswer = Static<typeof DescribeLifecycleHookTypesAnswerSchema>

export const GlobalTimeoutSchema = Type.Integer({ ref: 'GlobalTimeout' })

export type GlobalTimeout = Static<typeof GlobalTimeoutSchema>

export const LifecycleHookSchema = Type.Object(
  {
    LifecycleHookName: Type.Optional(
      Type.Intersect([
        AsciiStringMaxLen255Schema,
        Type.Any({ description: 'The name of the lifecycle hook.' }),
      ]),
    ),
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group for the lifecycle hook.' }),
      ]),
    ),
    LifecycleTransition: Type.Optional(
      Type.Intersect([
        LifecycleTransitionSchema,
        Type.Any({
          description:
            '<p>The lifecycle transition.</p> <p>Valid values: <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> | <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p>',
        }),
      ]),
    ),
    NotificationTargetARN: Type.Optional(
      Type.Intersect([
        NotificationTargetResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the target that Amazon EC2 Auto Scaling sends notifications to when an instance is in a wait state for the lifecycle hook.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target (an Amazon SNS topic or an Amazon SQS queue).',
        }),
      ]),
    ),
    NotificationMetadata: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            'Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the notification target.',
        }),
      ]),
    ),
    HeartbeatTimeout: Type.Optional(
      Type.Intersect([
        HeartbeatTimeoutSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, that can elapse before the lifecycle hook times out. If the lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the <code>DefaultResult</code> property.',
        }),
      ]),
    ),
    GlobalTimeout: Type.Optional(
      Type.Intersect([
        GlobalTimeoutSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, that an instance can remain in a wait state. The maximum is 172800 seconds (48 hours) or 100 times <code>HeartbeatTimeout</code>, whichever is smaller.',
        }),
      ]),
    ),
    DefaultResult: Type.Optional(
      Type.Intersect([
        LifecycleActionResultSchema,
        Type.Any({
          description:
            '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'LifecycleHook',
    description:
      'Describes a lifecycle hook. A lifecycle hook lets you create solutions that are aware of events in the Auto Scaling instance lifecycle, and then perform a custom action on instances when the corresponding lifecycle event occurs.',
  },
)

export type LifecycleHook = Static<typeof LifecycleHookSchema>

export const LifecycleHooksSchema = Type.Array(LifecycleHookSchema, { ref: 'LifecycleHooks' })

export type LifecycleHooks = Static<typeof LifecycleHooksSchema>

export const DescribeLifecycleHooksAnswerSchema = Type.Object(
  {
    LifecycleHooks: Type.Optional(
      Type.Intersect([
        LifecycleHooksSchema,
        Type.Any({ description: 'The lifecycle hooks for the specified group.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeLifecycleHooksAnswer',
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
  },
)

export type DescribeLifecycleHooksAnswer = Static<typeof DescribeLifecycleHooksAnswerSchema>

export const LoadBalancerTargetGroupStateSchema = Type.Object(
  {
    LoadBalancerTargetGroupARN: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen511Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The state of the target group.</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the target group.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the target group. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the target group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'LoadBalancerTargetGroupState', description: 'Describes the state of a target group.' },
)

export type LoadBalancerTargetGroupState = Static<typeof LoadBalancerTargetGroupStateSchema>

export const LoadBalancerTargetGroupStatesSchema = Type.Array(LoadBalancerTargetGroupStateSchema, {
  ref: 'LoadBalancerTargetGroupStates',
})

export type LoadBalancerTargetGroupStates = Static<typeof LoadBalancerTargetGroupStatesSchema>

export const DescribeLoadBalancerTargetGroupsResponseSchema = Type.Object(
  {
    LoadBalancerTargetGroups: Type.Optional(
      Type.Intersect([
        LoadBalancerTargetGroupStatesSchema,
        Type.Any({ description: 'Information about the target groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancerTargetGroupsResponse',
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
  },
)

export type DescribeLoadBalancerTargetGroupsResponse = Static<
  typeof DescribeLoadBalancerTargetGroupsResponseSchema
>

export const LoadBalancerStateSchema = Type.Object(
  {
    LoadBalancerName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the load balancer.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>One of the following load balancer states:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer.</p> </li> <li> <p> <code>InService</code> - At least one Auto Scaling instance passed an <code>ELB</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer. If connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'LoadBalancerState', description: 'Describes the state of a Classic Load Balancer.' },
)

export type LoadBalancerState = Static<typeof LoadBalancerStateSchema>

export const LoadBalancerStatesSchema = Type.Array(LoadBalancerStateSchema, {
  ref: 'LoadBalancerStates',
})

export type LoadBalancerStates = Static<typeof LoadBalancerStatesSchema>

export const DescribeLoadBalancersResponseSchema = Type.Object(
  {
    LoadBalancers: Type.Optional(
      Type.Intersect([LoadBalancerStatesSchema, Type.Any({ description: 'The load balancers.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancersResponse',
    examples: [{ LoadBalancers: [{ LoadBalancerName: 'my-load-balancer', State: 'Added' }] }],
  },
)

export type DescribeLoadBalancersResponse = Static<typeof DescribeLoadBalancersResponseSchema>

export const MetricCollectionTypeSchema = Type.Object(
  {
    Metric: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>One of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'MetricCollectionType', description: 'Describes a metric.' },
)

export type MetricCollectionType = Static<typeof MetricCollectionTypeSchema>

export const MetricCollectionTypesSchema = Type.Array(MetricCollectionTypeSchema, {
  ref: 'MetricCollectionTypes',
})

export type MetricCollectionTypes = Static<typeof MetricCollectionTypesSchema>

export const MetricGranularityTypeSchema = Type.Object(
  {
    Granularity: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The granularity. The only valid value is <code>1Minute</code>.' }),
      ]),
    ),
  },
  { ref: 'MetricGranularityType', description: 'Describes a granularity of a metric.' },
)

export type MetricGranularityType = Static<typeof MetricGranularityTypeSchema>

export const MetricGranularityTypesSchema = Type.Array(MetricGranularityTypeSchema, {
  ref: 'MetricGranularityTypes',
})

export type MetricGranularityTypes = Static<typeof MetricGranularityTypesSchema>

export const DescribeMetricCollectionTypesAnswerSchema = Type.Object(
  {
    Metrics: Type.Optional(
      Type.Intersect([MetricCollectionTypesSchema, Type.Any({ description: 'The metrics.' })]),
    ),
    Granularities: Type.Optional(
      Type.Intersect([
        MetricGranularityTypesSchema,
        Type.Any({ description: 'The granularities for the metrics.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeMetricCollectionTypesAnswer',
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
  },
)

export type DescribeMetricCollectionTypesAnswer = Static<
  typeof DescribeMetricCollectionTypesAnswerSchema
>

export const NotificationConfigurationSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    TopicARN: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Amazon SNS topic.' }),
      ]),
    ),
    NotificationType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>One of the following event notification types:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCH_ERROR</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATE_ERROR</code> </p> </li> <li> <p> <code>autoscaling:TEST_NOTIFICATION</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'NotificationConfiguration', description: 'Describes a notification.' },
)

export type NotificationConfiguration = Static<typeof NotificationConfigurationSchema>

export const NotificationConfigurationsSchema = Type.Array(NotificationConfigurationSchema, {
  ref: 'NotificationConfigurations',
})

export type NotificationConfigurations = Static<typeof NotificationConfigurationsSchema>

export const DescribeNotificationConfigurationsAnswerSchema = Type.Object(
  {
    NotificationConfigurations: Type.Intersect([
      NotificationConfigurationsSchema,
      Type.Any({ description: 'The notification configurations.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeNotificationConfigurationsAnswer',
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
  },
)

export type DescribeNotificationConfigurationsAnswer = Static<
  typeof DescribeNotificationConfigurationsAnswerSchema
>

export const MinAdjustmentStepSchema = Type.Integer({ ref: 'MinAdjustmentStep', deprecated: true })

export type MinAdjustmentStep = Static<typeof MinAdjustmentStepSchema>

export const MinAdjustmentMagnitudeSchema = Type.Integer({ ref: 'MinAdjustmentMagnitude' })

export type MinAdjustmentMagnitude = Static<typeof MinAdjustmentMagnitudeSchema>

export const PolicyIncrementSchema = Type.Integer({ ref: 'PolicyIncrement' })

export type PolicyIncrement = Static<typeof PolicyIncrementSchema>

export const MetricScaleSchema = Type.Number({ ref: 'MetricScale' })

export type MetricScale = Static<typeof MetricScaleSchema>

export const StepAdjustmentSchema = Type.Object(
  {
    MetricIntervalLowerBound: Type.Optional(
      Type.Intersect([
        MetricScaleSchema,
        Type.Any({
          description:
            'The lower bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the lower bound is inclusive (the metric must be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive (the metric must be greater than the threshold plus the lower bound). A null value indicates negative infinity.',
        }),
      ]),
    ),
    MetricIntervalUpperBound: Type.Optional(
      Type.Intersect([
        MetricScaleSchema,
        Type.Any({
          description:
            '<p>The upper bound for the difference between the alarm threshold and the CloudWatch metric. If the metric value is above the breach threshold, the upper bound is exclusive (the metric must be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must be less than or equal to the threshold plus the upper bound). A null value indicates positive infinity.</p> <p>The upper bound must be greater than the lower bound.</p>',
        }),
      ]),
    ),
    ScalingAdjustment: Type.Intersect([
      PolicyIncrementSchema,
      Type.Any({
        description:
          'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.',
      }),
    ]),
  },
  {
    ref: 'StepAdjustment',
    description:
      '<p>Describes information used to create a step adjustment for a step scaling policy.</p> <p>For the following examples, suppose that you have an alarm with a breach threshold of 50:</p> <ul> <li> <p>To trigger the adjustment when the metric is greater than or equal to 50 and less than 60, specify a lower bound of 0 and an upper bound of 10.</p> </li> <li> <p>To trigger the adjustment when the metric is greater than 40 and less than or equal to 50, specify a lower bound of -10 and an upper bound of 0.</p> </li> </ul> <p>There are a few rules for the step adjustments for your step policy:</p> <ul> <li> <p>The ranges of your step adjustments can\'t overlap or have a gap.</p> </li> <li> <p>At most, one step adjustment can have a null lower bound. If one step adjustment has a negative lower bound, then there must be a step adjustment with a null lower bound.</p> </li> <li> <p>At most, one step adjustment can have a null upper bound. If one step adjustment has a positive upper bound, then there must be a step adjustment with a null upper bound.</p> </li> <li> <p>The upper and lower bound can\'t be null in the same step adjustment.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-steps">Step adjustments</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type StepAdjustment = Static<typeof StepAdjustmentSchema>

export const StepAdjustmentsSchema = Type.Array(StepAdjustmentSchema, { ref: 'StepAdjustments' })

export type StepAdjustments = Static<typeof StepAdjustmentsSchema>

export const EstimatedInstanceWarmupSchema = Type.Integer({ ref: 'EstimatedInstanceWarmup' })

export type EstimatedInstanceWarmup = Static<typeof EstimatedInstanceWarmupSchema>

export const AlarmSchema = Type.Object(
  {
    AlarmName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the alarm.' }),
      ]),
    ),
    AlarmARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      ]),
    ),
  },
  { ref: 'Alarm', description: 'Describes an alarm.' },
)

export type Alarm = Static<typeof AlarmSchema>

export const AlarmsSchema = Type.Array(AlarmSchema, { ref: 'Alarms' })

export type Alarms = Static<typeof AlarmsSchema>

export const MetricTypeSchema = Type.Union(
  [
    Type.Literal('ASGAverageCPUUtilization'),
    Type.Literal('ASGAverageNetworkIn'),
    Type.Literal('ASGAverageNetworkOut'),
    Type.Literal('ALBRequestCountPerTarget'),
  ],
  { ref: 'MetricType' },
)

export type MetricType = Static<typeof MetricTypeSchema>

export const PredefinedMetricSpecificationSchema = Type.Object(
  {
    PredefinedMetricType: Type.Intersect([
      MetricTypeSchema,
      Type.Any({
        description:
          '<p>The metric type. The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> - Average CPU utilization of the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkIn</code> - Average number of bytes received on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ASGAverageNetworkOut</code> - Average number of bytes sent out on all network interfaces by the Auto Scaling group.</p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> - Average Application Load Balancer request count per target for your Auto Scaling group.</p> </li> </ul>',
      }),
    ]),
    ResourceLabel: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredefinedMetricSpecification',
    description:
      'Represents a predefined metric for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.',
  },
)

export type PredefinedMetricSpecification = Static<typeof PredefinedMetricSpecificationSchema>

export const MetricNameSchema = Type.String({ ref: 'MetricName' })

export type MetricName = Static<typeof MetricNameSchema>

export const MetricNamespaceSchema = Type.String({ ref: 'MetricNamespace' })

export type MetricNamespace = Static<typeof MetricNamespaceSchema>

export const MetricDimensionNameSchema = Type.String({ ref: 'MetricDimensionName' })

export type MetricDimensionName = Static<typeof MetricDimensionNameSchema>

export const MetricDimensionValueSchema = Type.String({ ref: 'MetricDimensionValue' })

export type MetricDimensionValue = Static<typeof MetricDimensionValueSchema>

export const MetricDimensionSchema = Type.Object(
  {
    Name: Type.Intersect([
      MetricDimensionNameSchema,
      Type.Any({ description: 'The name of the dimension.' }),
    ]),
    Value: Type.Intersect([
      MetricDimensionValueSchema,
      Type.Any({ description: 'The value of the dimension.' }),
    ]),
  },
  { ref: 'MetricDimension', description: 'Describes the dimension of a metric.' },
)

export type MetricDimension = Static<typeof MetricDimensionSchema>

export const MetricDimensionsSchema = Type.Array(MetricDimensionSchema, { ref: 'MetricDimensions' })

export type MetricDimensions = Static<typeof MetricDimensionsSchema>

export const MetricStatisticSchema = Type.Union(
  [
    Type.Literal('Average'),
    Type.Literal('Minimum'),
    Type.Literal('Maximum'),
    Type.Literal('SampleCount'),
    Type.Literal('Sum'),
  ],
  { ref: 'MetricStatistic' },
)

export type MetricStatistic = Static<typeof MetricStatisticSchema>

export const MetricUnitSchema = Type.String({ ref: 'MetricUnit' })

export type MetricUnit = Static<typeof MetricUnitSchema>

export const MetricSchema = Type.Object(
  {
    Namespace: Type.Intersect([
      MetricNamespaceSchema,
      Type.Any({
        description:
          'The namespace of the metric. For more information, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>.',
      }),
    ]),
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the metric.' }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        MetricDimensionsSchema,
        Type.Any({
          description:
            '<p>The dimensions for the metric. For the list of available dimensions, see the Amazon Web Services documentation available from the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics </a> in the <i>Amazon CloudWatch User Guide</i>. </p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Metric', description: 'Represents a specific metric. ' },
)

export type Metric = Static<typeof MetricSchema>

export const XmlStringMetricStatSchema = Type.String({
  ref: 'XmlStringMetricStat',
  minLength: 1,
  maxLength: 100,
})

export type XmlStringMetricStat = Static<typeof XmlStringMetricStatSchema>

export const TargetTrackingMetricStatSchema = Type.Object(
  {
    Metric: Type.Intersect([MetricSchema, Type.Any({ description: 'The metric to use.' })]),
    Stat: Type.Intersect([
      XmlStringMetricStatSchema,
      Type.Any({
        description:
          '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metric for scaling is <code>Average</code>.</p>',
      }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([
        MetricUnitSchema,
        Type.Any({
          description:
            'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetTrackingMetricStat',
    description:
      '<p>This structure defines the CloudWatch metric to return, along with the statistic and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  },
)

export type TargetTrackingMetricStat = Static<typeof TargetTrackingMetricStatSchema>

export const XmlStringMetricLabelSchema = Type.String({
  ref: 'XmlStringMetricLabel',
  maxLength: 2047,
})

export type XmlStringMetricLabel = Static<typeof XmlStringMetricLabelSchema>

export const ReturnDataSchema = Type.Boolean({ ref: 'ReturnData' })

export type ReturnData = Static<typeof ReturnDataSchema>

export const TargetTrackingMetricDataQuerySchema = Type.Object(
  {
    Id: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          "A short name that identifies the object's results in the response. This name must be unique among all <code>TargetTrackingMetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
      }),
    ]),
    Expression: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen2047Schema,
        Type.Any({
          description:
            '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
        }),
      ]),
    ),
    MetricStat: Type.Optional(
      Type.Intersect([
        TargetTrackingMetricStatSchema,
        Type.Any({
          description:
            '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>TargetTrackingMetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
        }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        XmlStringMetricLabelSchema,
        Type.Any({
          description:
            'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
        }),
      ]),
    ),
    ReturnData: Type.Optional(
      Type.Intersect([
        ReturnDataSchema,
        Type.Any({
          description:
            '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetTrackingMetricDataQuery',
    description:
      'The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.',
  },
)

export type TargetTrackingMetricDataQuery = Static<typeof TargetTrackingMetricDataQuerySchema>

export const TargetTrackingMetricDataQueriesSchema = Type.Array(
  TargetTrackingMetricDataQuerySchema,
  { ref: 'TargetTrackingMetricDataQueries' },
)

export type TargetTrackingMetricDataQueries = Static<typeof TargetTrackingMetricDataQueriesSchema>

export const CustomizedMetricSpecificationSchema = Type.Object(
  {
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            'The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
        }),
      ]),
    ),
    Namespace: Type.Optional(
      Type.Intersect([
        MetricNamespaceSchema,
        Type.Any({ description: 'The namespace of the metric.' }),
      ]),
    ),
    Dimensions: Type.Optional(
      Type.Intersect([
        MetricDimensionsSchema,
        Type.Any({
          description:
            '<p>The dimensions of the metric.</p> <p>Conditional: If you published your metric with dimensions, you must specify the same dimensions in your scaling policy.</p>',
        }),
      ]),
    ),
    Statistic: Type.Optional(
      Type.Intersect([
        MetricStatisticSchema,
        Type.Any({ description: 'The statistic of the metric.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        MetricUnitSchema,
        Type.Any({
          description:
            'The unit of the metric. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        TargetTrackingMetricDataQueriesSchema,
        Type.Any({
          description:
            'The metrics to include in the target tracking scaling policy, as a metric data query. This can include both raw metric and metric math expressions.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomizedMetricSpecification',
    description:
      '<p>Represents a CloudWatch metric of your choosing for a target tracking scaling policy to use with Amazon EC2 Auto Scaling.</p> <p>To create your customized metric specification:</p> <ul> <li> <p>Add values for each required property from CloudWatch. You can use an existing metric, or a new metric that you create. To use your own metric, you must first publish the metric to CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html">Publish custom metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Choose a metric that changes proportionally with capacity. The value of the metric should increase or decrease in inverse proportion to the number of capacity units. That is, the value of the metric should decrease when capacity increases.</p> </li> </ul> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a>.</p> <note> <p>Each individual service provides information about the metrics, namespace, and dimensions they use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html">Amazon Web Services services that publish CloudWatch metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </note>',
  },
)

export type CustomizedMetricSpecification = Static<typeof CustomizedMetricSpecificationSchema>

export const DisableScaleInSchema = Type.Boolean({ ref: 'DisableScaleIn' })

export type DisableScaleIn = Static<typeof DisableScaleInSchema>

export const TargetTrackingConfigurationSchema = Type.Object(
  {
    PredefinedMetricSpecification: Type.Optional(
      Type.Intersect([
        PredefinedMetricSpecificationSchema,
        Type.Any({
          description:
            'A predefined metric. You must specify either a predefined metric or a customized metric.',
        }),
      ]),
    ),
    CustomizedMetricSpecification: Type.Optional(
      Type.Intersect([
        CustomizedMetricSpecificationSchema,
        Type.Any({
          description:
            'A customized metric. You must specify either a predefined metric or a customized metric.',
        }),
      ]),
    ),
    TargetValue: Type.Intersect([
      MetricScaleSchema,
      Type.Any({
        description:
          '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
      }),
    ]),
    DisableScaleIn: Type.Optional(
      Type.Intersect([
        DisableScaleInSchema,
        Type.Any({
          description:
            "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'TargetTrackingConfiguration',
    description:
      'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  },
)

export type TargetTrackingConfiguration = Static<typeof TargetTrackingConfigurationSchema>

export const ScalingPolicyEnabledSchema = Type.Boolean({ ref: 'ScalingPolicyEnabled' })

export type ScalingPolicyEnabled = Static<typeof ScalingPolicyEnabledSchema>

export const PredefinedMetricPairTypeSchema = Type.Union(
  [
    Type.Literal('ASGCPUUtilization'),
    Type.Literal('ASGNetworkIn'),
    Type.Literal('ASGNetworkOut'),
    Type.Literal('ALBRequestCount'),
  ],
  { ref: 'PredefinedMetricPairType' },
)

export type PredefinedMetricPairType = Static<typeof PredefinedMetricPairTypeSchema>

export const PredictiveScalingPredefinedMetricPairSchema = Type.Object(
  {
    PredefinedMetricType: Type.Intersect([
      PredefinedMetricPairTypeSchema,
      Type.Any({
        description:
          "Indicates which metrics to use. There are two different types of metrics for each metric type: one is a load metric and one is a scaling metric. For example, if the metric type is <code>ASGCPUUtilization</code>, the Auto Scaling group's total CPU metric is used as the load metric, and the average CPU metric is used for the scaling metric.",
      }),
    ]),
    ResourceLabel: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the total and average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictiveScalingPredefinedMetricPair',
    description: 'Represents a metric pair for a predictive scaling policy. ',
  },
)

export type PredictiveScalingPredefinedMetricPair = Static<
  typeof PredictiveScalingPredefinedMetricPairSchema
>

export const PredefinedScalingMetricTypeSchema = Type.Union(
  [
    Type.Literal('ASGAverageCPUUtilization'),
    Type.Literal('ASGAverageNetworkIn'),
    Type.Literal('ASGAverageNetworkOut'),
    Type.Literal('ALBRequestCountPerTarget'),
  ],
  { ref: 'PredefinedScalingMetricType' },
)

export type PredefinedScalingMetricType = Static<typeof PredefinedScalingMetricTypeSchema>

export const PredictiveScalingPredefinedScalingMetricSchema = Type.Object(
  {
    PredefinedMetricType: Type.Intersect([
      PredefinedScalingMetricTypeSchema,
      Type.Any({ description: 'The metric type.' }),
    ]),
    ResourceLabel: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the average request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictiveScalingPredefinedScalingMetric',
    description:
      '<p>Describes a scaling metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  },
)

export type PredictiveScalingPredefinedScalingMetric = Static<
  typeof PredictiveScalingPredefinedScalingMetricSchema
>

export const PredefinedLoadMetricTypeSchema = Type.Union(
  [
    Type.Literal('ASGTotalCPUUtilization'),
    Type.Literal('ASGTotalNetworkIn'),
    Type.Literal('ASGTotalNetworkOut'),
    Type.Literal('ALBTargetGroupRequestCount'),
  ],
  { ref: 'PredefinedLoadMetricType' },
)

export type PredefinedLoadMetricType = Static<typeof PredefinedLoadMetricTypeSchema>

export const PredictiveScalingPredefinedLoadMetricSchema = Type.Object(
  {
    PredefinedMetricType: Type.Intersect([
      PredefinedLoadMetricTypeSchema,
      Type.Any({ description: 'The metric type.' }),
    ]),
    ResourceLabel: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            '<p>A label that uniquely identifies a specific Application Load Balancer target group from which to determine the request count served by your Auto Scaling group. You can\'t specify a resource label unless the target group is attached to the Auto Scaling group.</p> <p>You create the resource label by appending the final portion of the load balancer ARN and the final portion of the target group ARN into a single value, separated by a forward slash (/). The format of the resource label is:</p> <p> <code>app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff</code>.</p> <p>Where:</p> <ul> <li> <p>app/&lt;load-balancer-name&gt;/&lt;load-balancer-id&gt; is the final portion of the load balancer ARN</p> </li> <li> <p>targetgroup/&lt;target-group-name&gt;/&lt;target-group-id&gt; is the final portion of the target group ARN.</p> </li> </ul> <p>To find the ARN for an Application Load Balancer, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> API operation. To find the ARN for the target group, use the <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictiveScalingPredefinedLoadMetric',
    description:
      '<p>Describes a load metric for a predictive scaling policy.</p> <p>When returned in the output of <code>DescribePolicies</code>, it indicates that a predictive scaling policy uses individually specified load and scaling metrics instead of a metric pair.</p>',
  },
)

export type PredictiveScalingPredefinedLoadMetric = Static<
  typeof PredictiveScalingPredefinedLoadMetricSchema
>

export const MetricStatSchema = Type.Object(
  {
    Metric: Type.Intersect([
      MetricSchema,
      Type.Any({
        description:
          'The CloudWatch metric to return, including the metric name, namespace, and dimensions. To get the exact metric name, namespace, and dimensions, inspect the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_Metric.html">Metric</a> object that is returned by a call to <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_ListMetrics.html">ListMetrics</a>.',
      }),
    ]),
    Stat: Type.Intersect([
      XmlStringMetricStatSchema,
      Type.Any({
        description:
          '<p>The statistic to return. It can include any CloudWatch statistic or extended statistic. For a list of valid values, see the table in <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> <p>The most commonly used metrics for predictive scaling are <code>Average</code> and <code>Sum</code>.</p>',
      }),
    ]),
    Unit: Type.Optional(
      Type.Intersect([
        MetricUnitSchema,
        Type.Any({
          description:
            'The unit to use for the returned data points. For a complete list of the units that CloudWatch supports, see the <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">MetricDatum</a> data type in the <i>Amazon CloudWatch API Reference</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricStat',
    description:
      '<p>This structure defines the CloudWatch metric to return, along with the statistic, period, and unit.</p> <p>For more information about the CloudWatch terminology below, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html">Amazon CloudWatch concepts</a> in the <i>Amazon CloudWatch User Guide</i>.</p>',
  },
)

export type MetricStat = Static<typeof MetricStatSchema>

export const MetricDataQuerySchema = Type.Object(
  {
    Id: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          "A short name that identifies the object's results in the response. This name must be unique among all <code>MetricDataQuery</code> objects specified for a single scaling policy. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscores. The first character must be a lowercase letter. ",
      }),
    ]),
    Expression: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            '<p>The math expression to perform on the returned data, if this object is performing a math expression. This expression can use the <code>Id</code> of the other metrics to refer to those metrics, and can also use the <code>Id</code> of other expressions to use the result of those expressions. </p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
        }),
      ]),
    ),
    MetricStat: Type.Optional(
      Type.Intersect([
        MetricStatSchema,
        Type.Any({
          description:
            '<p>Information about the metric data to return.</p> <p>Conditional: Within each <code>MetricDataQuery</code> object, you must specify either <code>Expression</code> or <code>MetricStat</code>, but not both.</p>',
        }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([
        XmlStringMetricLabelSchema,
        Type.Any({
          description:
            'A human-readable label for this metric or expression. This is especially useful if this is a math expression, so that you know what the value represents.',
        }),
      ]),
    ),
    ReturnData: Type.Optional(
      Type.Intersect([
        ReturnDataSchema,
        Type.Any({
          description:
            '<p>Indicates whether to return the timestamps and raw data values of this metric. </p> <p>If you use any math expressions, specify <code>true</code> for this value for only the final math expression that the metric specification is based on. You must specify <code>false</code> for <code>ReturnData</code> for all the other metrics and expressions used in the metric specification.</p> <p>If you are only retrieving metrics and not performing any math expressions, do not specify anything for <code>ReturnData</code>. This sets it to its default (<code>true</code>).</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricDataQuery',
    description:
      '<p>The metric data to return. Also defines whether this call is returning data for one metric only, or whether it is performing a math expression on the values of returned metric statistics to create a new time series. A time series is a series of data points, each of which is associated with a timestamp.</p> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type MetricDataQuery = Static<typeof MetricDataQuerySchema>

export const MetricDataQueriesSchema = Type.Array(MetricDataQuerySchema, {
  ref: 'MetricDataQueries',
})

export type MetricDataQueries = Static<typeof MetricDataQueriesSchema>

export const PredictiveScalingCustomizedScalingMetricSchema = Type.Object(
  {
    MetricDataQueries: Type.Intersect([
      MetricDataQueriesSchema,
      Type.Any({
        description:
          'One or more metric data queries to provide the data points for a scaling metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
      }),
    ]),
  },
  {
    ref: 'PredictiveScalingCustomizedScalingMetric',
    description: 'Describes a custom scaling metric for a predictive scaling policy.',
  },
)

export type PredictiveScalingCustomizedScalingMetric = Static<
  typeof PredictiveScalingCustomizedScalingMetricSchema
>

export const PredictiveScalingCustomizedLoadMetricSchema = Type.Object(
  {
    MetricDataQueries: Type.Intersect([
      MetricDataQueriesSchema,
      Type.Any({
        description:
          'One or more metric data queries to provide the data points for a load metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
      }),
    ]),
  },
  {
    ref: 'PredictiveScalingCustomizedLoadMetric',
    description: 'Describes a custom load metric for a predictive scaling policy.',
  },
)

export type PredictiveScalingCustomizedLoadMetric = Static<
  typeof PredictiveScalingCustomizedLoadMetricSchema
>

export const PredictiveScalingCustomizedCapacityMetricSchema = Type.Object(
  {
    MetricDataQueries: Type.Intersect([
      MetricDataQueriesSchema,
      Type.Any({
        description:
          'One or more metric data queries to provide the data points for a capacity metric. Use multiple metric data queries only if you are performing a math expression on returned data. ',
      }),
    ]),
  },
  {
    ref: 'PredictiveScalingCustomizedCapacityMetric',
    description: 'Describes a customized capacity metric for a predictive scaling policy.',
  },
)

export type PredictiveScalingCustomizedCapacityMetric = Static<
  typeof PredictiveScalingCustomizedCapacityMetricSchema
>

export const PredictiveScalingMetricSpecificationSchema = Type.Object(
  {
    TargetValue: Type.Intersect([
      MetricScaleSchema,
      Type.Any({
        description:
          '<p>Specifies the target utilization.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
      }),
    ]),
    PredefinedMetricPairSpecification: Type.Optional(
      Type.Intersect([
        PredictiveScalingPredefinedMetricPairSchema,
        Type.Any({
          description:
            'The predefined metric pair specification from which Amazon EC2 Auto Scaling determines the appropriate scaling metric and load metric to use.',
        }),
      ]),
    ),
    PredefinedScalingMetricSpecification: Type.Optional(
      Type.Intersect([
        PredictiveScalingPredefinedScalingMetricSchema,
        Type.Any({ description: 'The predefined scaling metric specification.' }),
      ]),
    ),
    PredefinedLoadMetricSpecification: Type.Optional(
      Type.Intersect([
        PredictiveScalingPredefinedLoadMetricSchema,
        Type.Any({ description: 'The predefined load metric specification.' }),
      ]),
    ),
    CustomizedScalingMetricSpecification: Type.Optional(
      Type.Intersect([
        PredictiveScalingCustomizedScalingMetricSchema,
        Type.Any({ description: 'The customized scaling metric specification.' }),
      ]),
    ),
    CustomizedLoadMetricSpecification: Type.Optional(
      Type.Intersect([
        PredictiveScalingCustomizedLoadMetricSchema,
        Type.Any({ description: 'The customized load metric specification.' }),
      ]),
    ),
    CustomizedCapacityMetricSpecification: Type.Optional(
      Type.Intersect([
        PredictiveScalingCustomizedCapacityMetricSchema,
        Type.Any({ description: 'The customized capacity metric specification.' }),
      ]),
    ),
  },
  {
    ref: 'PredictiveScalingMetricSpecification',
    description:
      '<p>This structure specifies the metrics and target utilization settings for a predictive scaling policy. </p> <p>You must specify either a metric pair, or a load metric and a scaling metric individually. Specifying a metric pair instead of individual metrics provides a simpler way to configure metrics for a scaling policy. You choose the metric pair, and the policy automatically knows the correct sum and average statistics to use for the load metric and the scaling metric.</p> <p>Example</p> <ul> <li> <p>You create a predictive scaling policy and specify <code>ALBRequestCount</code> as the value for the metric pair and <code>1000.0</code> as the target value. For this type of metric, you must provide the metric dimension for the corresponding target group, so you also provide a resource label for the Application Load Balancer target group that is attached to your Auto Scaling group.</p> </li> <li> <p>The number of requests the target group receives per minute provides the load metric, and the request count averaged between the members of the target group provides the scaling metric. In CloudWatch, this refers to the <code>RequestCount</code> and <code>RequestCountPerTarget</code> metrics, respectively.</p> </li> <li> <p>For optimal use of predictive scaling, you adhere to the best practice of using a dynamic scaling policy to automatically scale between the minimum capacity and maximum capacity in response to real-time changes in resource utilization.</p> </li> <li> <p>Amazon EC2 Auto Scaling consumes data points for the load metric over the last 14 days and creates an hourly load forecast for predictive scaling. (A minimum of 24 hours of data is required.)</p> </li> <li> <p>After creating the load forecast, Amazon EC2 Auto Scaling determines when to reduce or increase the capacity of your Auto Scaling group in each hour of the forecast period so that the average number of requests received by each instance is as close to 1000 requests per minute as possible at all times.</p> </li> </ul> <p>For information about using custom metrics with predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-customized-metric-specification.html">Advanced predictive scaling policy configurations using custom metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type PredictiveScalingMetricSpecification = Static<
  typeof PredictiveScalingMetricSpecificationSchema
>

export const PredictiveScalingMetricSpecificationsSchema = Type.Array(
  PredictiveScalingMetricSpecificationSchema,
  { ref: 'PredictiveScalingMetricSpecifications' },
)

export type PredictiveScalingMetricSpecifications = Static<
  typeof PredictiveScalingMetricSpecificationsSchema
>

export const PredictiveScalingModeSchema = Type.Union(
  [Type.Literal('ForecastAndScale'), Type.Literal('ForecastOnly')],
  { ref: 'PredictiveScalingMode' },
)

export type PredictiveScalingMode = Static<typeof PredictiveScalingModeSchema>

export const PredictiveScalingSchedulingBufferTimeSchema = Type.Integer({
  ref: 'PredictiveScalingSchedulingBufferTime',
  minimum: 0,
})

export type PredictiveScalingSchedulingBufferTime = Static<
  typeof PredictiveScalingSchedulingBufferTimeSchema
>

export const PredictiveScalingMaxCapacityBreachBehaviorSchema = Type.Union(
  [Type.Literal('HonorMaxCapacity'), Type.Literal('IncreaseMaxCapacity')],
  { ref: 'PredictiveScalingMaxCapacityBreachBehavior' },
)

export type PredictiveScalingMaxCapacityBreachBehavior = Static<
  typeof PredictiveScalingMaxCapacityBreachBehaviorSchema
>

export const PredictiveScalingMaxCapacityBufferSchema = Type.Integer({
  ref: 'PredictiveScalingMaxCapacityBuffer',
  minimum: 0,
  maximum: 100,
})

export type PredictiveScalingMaxCapacityBuffer = Static<
  typeof PredictiveScalingMaxCapacityBufferSchema
>

export const PredictiveScalingConfigurationSchema = Type.Object(
  {
    MetricSpecifications: Type.Intersect([
      PredictiveScalingMetricSpecificationsSchema,
      Type.Any({
        description:
          '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
      }),
    ]),
    Mode: Type.Optional(
      Type.Intersect([
        PredictiveScalingModeSchema,
        Type.Any({
          description:
            'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
        }),
      ]),
    ),
    SchedulingBufferTime: Type.Optional(
      Type.Intersect([
        PredictiveScalingSchedulingBufferTimeSchema,
        Type.Any({
          description:
            '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
        }),
      ]),
    ),
    MaxCapacityBreachBehavior: Type.Optional(
      Type.Intersect([
        PredictiveScalingMaxCapacityBreachBehaviorSchema,
        Type.Any({
          description:
            '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxCapacityBuffer: Type.Optional(
      Type.Intersect([
        PredictiveScalingMaxCapacityBufferSchema,
        Type.Any({
          description:
            '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictiveScalingConfiguration',
    description:
      'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
  },
)

export type PredictiveScalingConfiguration = Static<typeof PredictiveScalingConfigurationSchema>

export const ScalingPolicySchema = Type.Object(
  {
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    PolicyName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the scaling policy.' }),
      ]),
    ),
    PolicyARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
      ]),
    ),
    PolicyType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen64Schema,
        Type.Any({
          description:
            '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    AdjustmentType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.',
        }),
      ]),
    ),
    MinAdjustmentStep: Type.Optional(
      Type.Intersect([
        MinAdjustmentStepSchema,
        Type.Any({
          description:
            'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
        }),
      ]),
    ),
    MinAdjustmentMagnitude: Type.Optional(
      Type.Intersect([
        MinAdjustmentMagnitudeSchema,
        Type.Any({
          description:
            'The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. ',
        }),
      ]),
    ),
    ScalingAdjustment: Type.Optional(
      Type.Intersect([
        PolicyIncrementSchema,
        Type.Any({
          description:
            'The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity.',
        }),
      ]),
    ),
    Cooldown: Type.Optional(
      Type.Intersect([
        CooldownSchema,
        Type.Any({ description: "The duration of the policy's cooldown period, in seconds." }),
      ]),
    ),
    StepAdjustments: Type.Optional(
      Type.Intersect([
        StepAdjustmentsSchema,
        Type.Any({
          description:
            'A set of adjustments that enable you to scale based on the size of the alarm breach.',
        }),
      ]),
    ),
    MetricAggregationType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen32Schema,
        Type.Any({
          description:
            'The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>.',
        }),
      ]),
    ),
    EstimatedInstanceWarmup: Type.Optional(
      Type.Intersect([
        EstimatedInstanceWarmupSchema,
        Type.Any({
          description:
            'The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics.',
        }),
      ]),
    ),
    Alarms: Type.Optional(
      Type.Intersect([
        AlarmsSchema,
        Type.Any({ description: 'The CloudWatch alarms related to the policy.' }),
      ]),
    ),
    TargetTrackingConfiguration: Type.Optional(
      Type.Intersect([
        TargetTrackingConfigurationSchema,
        Type.Any({ description: 'A target tracking scaling policy.' }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        ScalingPolicyEnabledSchema,
        Type.Any({
          description:
            'Indicates whether the policy is enabled (<code>true</code>) or disabled (<code>false</code>).',
        }),
      ]),
    ),
    PredictiveScalingConfiguration: Type.Optional(
      Type.Intersect([
        PredictiveScalingConfigurationSchema,
        Type.Any({ description: 'A predictive scaling policy.' }),
      ]),
    ),
  },
  { ref: 'ScalingPolicy', description: 'Describes a scaling policy.' },
)

export type ScalingPolicy = Static<typeof ScalingPolicySchema>

export const ScalingPoliciesSchema = Type.Array(ScalingPolicySchema, { ref: 'ScalingPolicies' })

export type ScalingPolicies = Static<typeof ScalingPoliciesSchema>

export const PoliciesTypeSchema = Type.Object(
  {
    ScalingPolicies: Type.Optional(
      Type.Intersect([ScalingPoliciesSchema, Type.Any({ description: 'The scaling policies.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'PoliciesType',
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
  },
)

export type PoliciesType = Static<typeof PoliciesTypeSchema>

export const ScalingActivityStatusCodeSchema = Type.Union(
  [
    Type.Literal('PendingSpotBidPlacement'),
    Type.Literal('WaitingForSpotInstanceRequestId'),
    Type.Literal('WaitingForSpotInstanceId'),
    Type.Literal('WaitingForInstanceId'),
    Type.Literal('PreInService'),
    Type.Literal('InProgress'),
    Type.Literal('WaitingForELBConnectionDraining'),
    Type.Literal('MidLifecycleAction'),
    Type.Literal('WaitingForInstanceWarmup'),
    Type.Literal('Successful'),
    Type.Literal('Failed'),
    Type.Literal('Cancelled'),
    Type.Literal('WaitingForConnectionDraining'),
  ],
  { ref: 'ScalingActivityStatusCode' },
)

export type ScalingActivityStatusCode = Static<typeof ScalingActivityStatusCodeSchema>

export const ProgressSchema = Type.Integer({ ref: 'Progress' })

export type Progress = Static<typeof ProgressSchema>

export const AutoScalingGroupStateSchema = Type.String({
  ref: 'AutoScalingGroupState',
  minLength: 1,
  maxLength: 32,
})

export type AutoScalingGroupState = Static<typeof AutoScalingGroupStateSchema>

export const ActivitySchema = Type.Object(
  {
    ActivityId: Type.Intersect([
      XmlStringSchema,
      Type.Any({ description: 'The ID of the activity.' }),
    ]),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'A friendly, more verbose description of the activity.' }),
      ]),
    ),
    Cause: Type.Intersect([
      XmlStringMaxLen1023Schema,
      Type.Any({ description: 'The reason the activity began.' }),
    ]),
    StartTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({ description: 'The start time of the activity.' }),
    ]),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'The end time of the activity.' }),
      ]),
    ),
    StatusCode: Type.Intersect([
      ScalingActivityStatusCodeSchema,
      Type.Any({ description: 'The current status of the activity.' }),
    ]),
    StatusMessage: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'A friendly, more verbose description of the activity status.' }),
      ]),
    ),
    Progress: Type.Optional(
      Type.Intersect([
        ProgressSchema,
        Type.Any({
          description: 'A value between 0 and 100 that indicates the progress of the activity.',
        }),
      ]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({ description: 'The details about the activity.' }),
      ]),
    ),
    AutoScalingGroupState: Type.Optional(
      Type.Intersect([
        AutoScalingGroupStateSchema,
        Type.Any({
          description:
            'The state of the Auto Scaling group, which is either <code>InService</code> or <code>Deleted</code>.',
        }),
      ]),
    ),
    AutoScalingGroupARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Auto Scaling group.' }),
      ]),
    ),
  },
  {
    ref: 'Activity',
    description:
      'Describes scaling activity, which is a long-running process that represents a change to your Auto Scaling group, such as changing its size or replacing an instance.',
  },
)

export type Activity = Static<typeof ActivitySchema>

export const ActivitiesSchema = Type.Array(ActivitySchema, { ref: 'Activities' })

export type Activities = Static<typeof ActivitiesSchema>

export const ActivitiesTypeSchema = Type.Object(
  {
    Activities: Type.Intersect([
      ActivitiesSchema,
      Type.Any({
        description:
          'The scaling activities. Activities are sorted by start time. Activities still in progress are described first.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivitiesType',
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
  },
)

export type ActivitiesType = Static<typeof ActivitiesTypeSchema>

export const ProcessTypeSchema = Type.Object(
  {
    ProcessName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          '<p>One of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ProcessType',
    description:
      '<p>Describes a process type.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html#process-types">Scaling processes</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
  },
)

export type ProcessType = Static<typeof ProcessTypeSchema>

export const ProcessesSchema = Type.Array(ProcessTypeSchema, { ref: 'Processes' })

export type Processes = Static<typeof ProcessesSchema>

export const ProcessesTypeSchema = Type.Object(
  {
    Processes: Type.Optional(
      Type.Intersect([
        ProcessesSchema,
        Type.Any({ description: 'The names of the process types.' }),
      ]),
    ),
  },
  {
    ref: 'ProcessesType',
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
  },
)

export type ProcessesType = Static<typeof ProcessesTypeSchema>

export const ScheduledUpdateGroupActionSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    ScheduledActionName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the scheduled action.' }),
      ]),
    ),
    ScheduledActionARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the scheduled action.' }),
      ]),
    ),
    Time: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'This property is no longer used.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description:
            'The date and time in UTC for this action to start. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description:
            'The date and time in UTC for the recurring schedule to end. For example, <code>"2019-06-01T00:00:00Z"</code>. ',
        }),
      ]),
    ),
    Recurrence: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The recurring schedule for the action, in Unix cron syntax format.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p>',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMinSizeSchema,
        Type.Any({ description: 'The minimum size of the Auto Scaling group.' }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMaxSizeSchema,
        Type.Any({ description: 'The maximum size of the Auto Scaling group.' }),
      ]),
    ),
    DesiredCapacity: Type.Optional(
      Type.Intersect([
        AutoScalingGroupDesiredCapacitySchema,
        Type.Any({
          description:
            'The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain.',
        }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The time zone for the cron expression.' }),
      ]),
    ),
  },
  { ref: 'ScheduledUpdateGroupAction', description: 'Describes a scheduled scaling action.' },
)

export type ScheduledUpdateGroupAction = Static<typeof ScheduledUpdateGroupActionSchema>

export const ScheduledUpdateGroupActionsSchema = Type.Array(ScheduledUpdateGroupActionSchema, {
  ref: 'ScheduledUpdateGroupActions',
})

export type ScheduledUpdateGroupActions = Static<typeof ScheduledUpdateGroupActionsSchema>

export const ScheduledActionsTypeSchema = Type.Object(
  {
    ScheduledUpdateGroupActions: Type.Optional(
      Type.Intersect([
        ScheduledUpdateGroupActionsSchema,
        Type.Any({ description: 'The scheduled actions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledActionsType',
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
  },
)

export type ScheduledActionsType = Static<typeof ScheduledActionsTypeSchema>

export const TagsTypeSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagDescriptionListSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'A string that indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'TagsType',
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
  },
)

export type TagsType = Static<typeof TagsTypeSchema>

export const DescribeTerminationPolicyTypesAnswerSchema = Type.Object(
  {
    TerminationPolicyTypes: Type.Optional(
      Type.Intersect([
        TerminationPoliciesSchema,
        Type.Any({
          description:
            'The termination policies supported by Amazon EC2 Auto Scaling: <code>OldestInstance</code>, <code>OldestLaunchConfiguration</code>, <code>NewestInstance</code>, <code>ClosestToNextInstanceHour</code>, <code>Default</code>, <code>OldestLaunchTemplate</code>, and <code>AllocationStrategy</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTerminationPolicyTypesAnswer',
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
  },
)

export type DescribeTerminationPolicyTypesAnswer = Static<
  typeof DescribeTerminationPolicyTypesAnswerSchema
>

export const TrafficSourceStateSchema = Type.Object(
  {
    TrafficSource: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen511Schema,
        Type.Any({
          description:
            'This is replaced by <code>Identifier</code>.TrafficSource has been replaced by Identifier',
          deprecated: true,
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>Describes the current state of a traffic source.</p> <p>The state values are as follows:</p> <ul> <li> <p> <code>Adding</code> - The Auto Scaling instances are being registered with the load balancer or target group.</p> </li> <li> <p> <code>Added</code> - All Auto Scaling instances are registered with the load balancer or target group.</p> </li> <li> <p> <code>InService</code> - For an Elastic Load Balancing load balancer or target group, at least one Auto Scaling instance passed an <code>ELB</code> health check. For VPC Lattice, at least one Auto Scaling instance passed an <code>VPC_LATTICE</code> health check.</p> </li> <li> <p> <code>Removing</code> - The Auto Scaling instances are being deregistered from the load balancer or target group. If connection draining (deregistration delay) is enabled, Elastic Load Balancing or VPC Lattice waits for in-flight requests to complete before deregistering the instances.</p> </li> <li> <p> <code>Removed</code> - All Auto Scaling instances are deregistered from the load balancer or target group.</p> </li> </ul>',
        }),
      ]),
    ),
    Identifier: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen511Schema,
        Type.Any({ description: 'The unique identifier of the traffic source.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen511Schema,
        Type.Any({
          description:
            '<p>Provides additional context for the value of <code>Identifier</code>.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if <code>Identifier</code> is the name of a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if <code>Identifier</code> is the ARN of an Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.</p> </li> <li> <p> <code>vpc-lattice</code> if <code>Identifier</code> is the ARN of a VPC Lattice target group.</p> </li> </ul> <p>Required if the identifier is the name of a Classic Load Balancer.</p>',
        }),
      ]),
    ),
  },
  { ref: 'TrafficSourceState', description: 'Describes the state of a traffic source.' },
)

export type TrafficSourceState = Static<typeof TrafficSourceStateSchema>

export const TrafficSourceStatesSchema = Type.Array(TrafficSourceStateSchema, {
  ref: 'TrafficSourceStates',
})

export type TrafficSourceStates = Static<typeof TrafficSourceStatesSchema>

export const DescribeTrafficSourcesResponseSchema = Type.Object(
  {
    TrafficSources: Type.Optional(
      Type.Intersect([
        TrafficSourceStatesSchema,
        Type.Any({ description: 'Information about the traffic sources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTrafficSourcesResponse',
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
  },
)

export type DescribeTrafficSourcesResponse = Static<typeof DescribeTrafficSourcesResponseSchema>

export const DescribeWarmPoolAnswerSchema = Type.Object(
  {
    WarmPoolConfiguration: Type.Optional(
      Type.Intersect([
        WarmPoolConfigurationSchema,
        Type.Any({ description: 'The warm pool configuration details. ' }),
      ]),
    ),
    Instances: Type.Optional(
      Type.Intersect([
        InstancesSchema,
        Type.Any({ description: 'The instances that are currently in the warm pool.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'This string indicates that the response contains more items than can be returned in a single response. To receive additional items, specify this string for the <code>NextToken</code> value when requesting the next set of items. This value is null when there are no more items to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWarmPoolAnswer' },
)

export type DescribeWarmPoolAnswer = Static<typeof DescribeWarmPoolAnswerSchema>

export const DetachInstancesAnswerSchema = Type.Object(
  {
    Activities: Type.Optional(
      Type.Intersect([
        ActivitiesSchema,
        Type.Any({
          description:
            'The activities related to detaching the instances from the Auto Scaling group.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetachInstancesAnswer',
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
  },
)

export type DetachInstancesAnswer = Static<typeof DetachInstancesAnswerSchema>

export const DetachLoadBalancerTargetGroupsResultTypeSchema = Type.Object(
  {},
  { ref: 'DetachLoadBalancerTargetGroupsResultType' },
)

export type DetachLoadBalancerTargetGroupsResultType = Static<
  typeof DetachLoadBalancerTargetGroupsResultTypeSchema
>

export const DetachLoadBalancersResultTypeSchema = Type.Object(
  {},
  { ref: 'DetachLoadBalancersResultType' },
)

export type DetachLoadBalancersResultType = Static<typeof DetachLoadBalancersResultTypeSchema>

export const DetachTrafficSourcesResultTypeSchema = Type.Object(
  {},
  { ref: 'DetachTrafficSourcesResultType', examples: [{}] },
)

export type DetachTrafficSourcesResultType = Static<typeof DetachTrafficSourcesResultTypeSchema>

export const EnterStandbyAnswerSchema = Type.Object(
  {
    Activities: Type.Optional(
      Type.Intersect([
        ActivitiesSchema,
        Type.Any({
          description: 'The activities related to moving instances into <code>Standby</code> mode.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnterStandbyAnswer',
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
  },
)

export type EnterStandbyAnswer = Static<typeof EnterStandbyAnswerSchema>

export const ExitStandbyAnswerSchema = Type.Object(
  {
    Activities: Type.Optional(
      Type.Intersect([
        ActivitiesSchema,
        Type.Any({
          description:
            'The activities related to moving instances out of <code>Standby</code> mode.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExitStandbyAnswer',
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
  },
)

export type ExitStandbyAnswer = Static<typeof ExitStandbyAnswerSchema>

export const PredictiveScalingForecastTimestampsSchema = Type.Array(TimestampTypeSchema, {
  ref: 'PredictiveScalingForecastTimestamps',
})

export type PredictiveScalingForecastTimestamps = Static<
  typeof PredictiveScalingForecastTimestampsSchema
>

export const PredictiveScalingForecastValuesSchema = Type.Array(MetricScaleSchema, {
  ref: 'PredictiveScalingForecastValues',
})

export type PredictiveScalingForecastValues = Static<typeof PredictiveScalingForecastValuesSchema>

export const LoadForecastSchema = Type.Object(
  {
    Timestamps: Type.Intersect([
      PredictiveScalingForecastTimestampsSchema,
      Type.Any({ description: 'The timestamps for the data points, in UTC format.' }),
    ]),
    Values: Type.Intersect([
      PredictiveScalingForecastValuesSchema,
      Type.Any({ description: 'The values of the data points.' }),
    ]),
    MetricSpecification: Type.Intersect([
      PredictiveScalingMetricSpecificationSchema,
      Type.Any({ description: 'The metric specification for the load forecast.' }),
    ]),
  },
  {
    ref: 'LoadForecast',
    description:
      'A <code>GetPredictiveScalingForecast</code> call returns the load forecast for a predictive scaling policy. This structure includes the data points for that load forecast, along with the timestamps of those data points and the metric specification. ',
  },
)

export type LoadForecast = Static<typeof LoadForecastSchema>

export const LoadForecastsSchema = Type.Array(LoadForecastSchema, { ref: 'LoadForecasts' })

export type LoadForecasts = Static<typeof LoadForecastsSchema>

export const CapacityForecastSchema = Type.Object(
  {
    Timestamps: Type.Intersect([
      PredictiveScalingForecastTimestampsSchema,
      Type.Any({ description: 'The timestamps for the data points, in UTC format.' }),
    ]),
    Values: Type.Intersect([
      PredictiveScalingForecastValuesSchema,
      Type.Any({ description: 'The values of the data points.' }),
    ]),
  },
  {
    ref: 'CapacityForecast',
    description:
      'A <code>GetPredictiveScalingForecast</code> call returns the capacity forecast for a predictive scaling policy. This structure includes the data points for that capacity forecast, along with the timestamps of those data points. ',
  },
)

export type CapacityForecast = Static<typeof CapacityForecastSchema>

export const GetPredictiveScalingForecastAnswerSchema = Type.Object(
  {
    LoadForecast: Type.Intersect([
      LoadForecastsSchema,
      Type.Any({ description: 'The load forecast.' }),
    ]),
    CapacityForecast: Type.Intersect([
      CapacityForecastSchema,
      Type.Any({ description: 'The capacity forecast.' }),
    ]),
    UpdateTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({ description: 'The time the forecast was made.' }),
    ]),
  },
  { ref: 'GetPredictiveScalingForecastAnswer' },
)

export type GetPredictiveScalingForecastAnswer = Static<
  typeof GetPredictiveScalingForecastAnswerSchema
>

export const PutLifecycleHookAnswerSchema = Type.Object({}, { ref: 'PutLifecycleHookAnswer' })

export type PutLifecycleHookAnswer = Static<typeof PutLifecycleHookAnswerSchema>

export const PolicyARNTypeSchema = Type.Object(
  {
    PolicyARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the policy.' }),
      ]),
    ),
    Alarms: Type.Optional(
      Type.Intersect([
        AlarmsSchema,
        Type.Any({
          description: 'The CloudWatch alarms created for the target tracking scaling policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyARNType',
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
  },
)

export type PolicyARNType = Static<typeof PolicyARNTypeSchema>

export const PutWarmPoolAnswerSchema = Type.Object({}, { ref: 'PutWarmPoolAnswer' })

export type PutWarmPoolAnswer = Static<typeof PutWarmPoolAnswerSchema>

export const RecordLifecycleActionHeartbeatAnswerSchema = Type.Object(
  {},
  { ref: 'RecordLifecycleActionHeartbeatAnswer' },
)

export type RecordLifecycleActionHeartbeatAnswer = Static<
  typeof RecordLifecycleActionHeartbeatAnswerSchema
>

export const RollbackInstanceRefreshAnswerSchema = Type.Object(
  {
    InstanceRefreshId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The instance refresh ID associated with the request. This is the unique ID assigned to the instance refresh when it was started.',
        }),
      ]),
    ),
  },
  { ref: 'RollbackInstanceRefreshAnswer' },
)

export type RollbackInstanceRefreshAnswer = Static<typeof RollbackInstanceRefreshAnswerSchema>

export const IrreversibleInstanceRefreshFaultSchema = Type.Any({
  ref: 'IrreversibleInstanceRefreshFault',
})

export type IrreversibleInstanceRefreshFault = Static<typeof IrreversibleInstanceRefreshFaultSchema>

export const SetInstanceProtectionAnswerSchema = Type.Object(
  {},
  { ref: 'SetInstanceProtectionAnswer' },
)

export type SetInstanceProtectionAnswer = Static<typeof SetInstanceProtectionAnswerSchema>

export const StartInstanceRefreshAnswerSchema = Type.Object(
  {
    InstanceRefreshId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'A unique ID for tracking the progress of the instance refresh.' }),
      ]),
    ),
  },
  {
    ref: 'StartInstanceRefreshAnswer',
    examples: [{ InstanceRefreshId: '08b91cf7-8fa6-48af-b6a6-d227f40f1b9b' }],
  },
)

export type StartInstanceRefreshAnswer = Static<typeof StartInstanceRefreshAnswerSchema>

export const InstanceRefreshInProgressFaultSchema = Type.Any({
  ref: 'InstanceRefreshInProgressFault',
})

export type InstanceRefreshInProgressFault = Static<typeof InstanceRefreshInProgressFaultSchema>

export const ActivityTypeSchema = Type.Object(
  {
    Activity: Type.Optional(
      Type.Intersect([ActivitySchema, Type.Any({ description: 'A scaling activity.' })]),
    ),
  },
  { ref: 'ActivityType' },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const ActivityIdsSchema = Type.Array(XmlStringSchema, { ref: 'ActivityIds' })

export type ActivityIds = Static<typeof ActivityIdsSchema>

export const InstanceIdsSchema = Type.Array(XmlStringMaxLen19Schema, { ref: 'InstanceIds' })

export type InstanceIds = Static<typeof InstanceIdsSchema>

export const AttachInstancesQuerySchema = Type.Object(
  {
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdsSchema,
        Type.Any({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
      ]),
    ),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
  },
  { ref: 'AttachInstancesQuery' },
)

export type AttachInstancesQuery = Static<typeof AttachInstancesQuerySchema>

export const AttachLoadBalancerTargetGroupsTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    TargetGroupARNs: Type.Intersect([
      TargetGroupARNsSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARNs) of the target groups. You can specify up to 10 target groups. To get the ARN of a target group, use the Elastic Load Balancing <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeTargetGroups.html">DescribeTargetGroups</a> API operation.',
      }),
    ]),
  },
  { ref: 'AttachLoadBalancerTargetGroupsType' },
)

export type AttachLoadBalancerTargetGroupsType = Static<
  typeof AttachLoadBalancerTargetGroupsTypeSchema
>

export const AttachLoadBalancersTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    LoadBalancerNames: Type.Intersect([
      LoadBalancerNamesSchema,
      Type.Any({
        description: 'The names of the load balancers. You can specify up to 10 load balancers.',
      }),
    ]),
  },
  { ref: 'AttachLoadBalancersType' },
)

export type AttachLoadBalancersType = Static<typeof AttachLoadBalancersTypeSchema>

export const AttachTrafficSourcesTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    TrafficSources: Type.Intersect([
      TrafficSourcesSchema,
      Type.Any({
        description:
          'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
      }),
    ]),
  },
  { ref: 'AttachTrafficSourcesType' },
)

export type AttachTrafficSourcesType = Static<typeof AttachTrafficSourcesTypeSchema>

export const AutoScalingGroupNamesSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'AutoScalingGroupNames',
})

export type AutoScalingGroupNames = Static<typeof AutoScalingGroupNamesSchema>

export const MaxRecordsSchema = Type.Integer({ ref: 'MaxRecords' })

export type MaxRecords = Static<typeof MaxRecordsSchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const AutoScalingGroupNamesTypeSchema = Type.Object(
  {
    AutoScalingGroupNames: Type.Optional(
      Type.Intersect([
        AutoScalingGroupNamesSchema,
        Type.Any({
          description:
            '<p>The names of the Auto Scaling groups. By default, you can only specify up to 50 names. You can optionally increase this limit using the <code>MaxRecords</code> property.</p> <p>If you omit this property, all Auto Scaling groups are described.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description: 'One or more filters to limit the results based on specific tags. ',
        }),
      ]),
    ),
  },
  { ref: 'AutoScalingGroupNamesType' },
)

export type AutoScalingGroupNamesType = Static<typeof AutoScalingGroupNamesTypeSchema>

export const ScheduledActionNamesSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'ScheduledActionNames',
})

export type ScheduledActionNames = Static<typeof ScheduledActionNamesSchema>

export const BatchDeleteScheduledActionTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ScheduledActionNames: Type.Intersect([
      ScheduledActionNamesSchema,
      Type.Any({
        description:
          'The names of the scheduled actions to delete. The maximum number allowed is 50. ',
      }),
    ]),
  },
  { ref: 'BatchDeleteScheduledActionType' },
)

export type BatchDeleteScheduledActionType = Static<typeof BatchDeleteScheduledActionTypeSchema>

export const ScheduledUpdateGroupActionRequestsSchema = Type.Array(
  ScheduledUpdateGroupActionRequestSchema,
  { ref: 'ScheduledUpdateGroupActionRequests' },
)

export type ScheduledUpdateGroupActionRequests = Static<
  typeof ScheduledUpdateGroupActionRequestsSchema
>

export const BatchPutScheduledUpdateGroupActionTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ScheduledUpdateGroupActions: Type.Intersect([
      ScheduledUpdateGroupActionRequestsSchema,
      Type.Any({ description: 'One or more scheduled actions. The maximum number allowed is 50.' }),
    ]),
  },
  { ref: 'BatchPutScheduledUpdateGroupActionType' },
)

export type BatchPutScheduledUpdateGroupActionType = Static<
  typeof BatchPutScheduledUpdateGroupActionTypeSchema
>

export const CancelInstanceRefreshTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
  },
  { ref: 'CancelInstanceRefreshType' },
)

export type CancelInstanceRefreshType = Static<typeof CancelInstanceRefreshTypeSchema>

export const LifecycleActionTokenSchema = Type.String({
  ref: 'LifecycleActionToken',
  minLength: 36,
  maxLength: 36,
})

export type LifecycleActionToken = Static<typeof LifecycleActionTokenSchema>

export const CompleteLifecycleActionTypeSchema = Type.Object(
  {
    LifecycleHookName: Type.Intersect([
      AsciiStringMaxLen255Schema,
      Type.Any({ description: 'The name of the lifecycle hook.' }),
    ]),
    AutoScalingGroupName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    LifecycleActionToken: Type.Optional(
      Type.Intersect([
        LifecycleActionTokenSchema,
        Type.Any({
          description:
            'A universally unique identifier (UUID) that identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target you specified when you created the lifecycle hook.',
        }),
      ]),
    ),
    LifecycleActionResult: Type.Intersect([
      LifecycleActionResultSchema,
      Type.Any({
        description:
          'The action for the group to take. You can specify either <code>CONTINUE</code> or <code>ABANDON</code>.',
      }),
    ]),
    InstanceId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen19Schema,
        Type.Any({ description: 'The ID of the instance.' }),
      ]),
    ),
  },
  { ref: 'CompleteLifecycleActionType' },
)

export type CompleteLifecycleActionType = Static<typeof CompleteLifecycleActionTypeSchema>

export const LifecycleHookSpecificationsSchema = Type.Array(LifecycleHookSpecificationSchema, {
  ref: 'LifecycleHookSpecifications',
})

export type LifecycleHookSpecifications = Static<typeof LifecycleHookSpecificationsSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const CreateAutoScalingGroupTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          '<p>The name of the Auto Scaling group. This name must be unique per Region per account.</p> <p>The name can contain any ASCII character 33 to 126 including most punctuation characters, digits, and upper and lowercased letters.</p> <note> <p>You cannot use a colon (:) in the name.</p> </note>',
      }),
    ]),
    LaunchConfigurationName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The name of the launch configuration to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p>',
        }),
      ]),
    ),
    LaunchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            '<p>Information used to specify the launch template and version to use to launch instances. </p> <p>Conditional: You must specify either a launch template (<code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>) or a launch configuration (<code>LaunchConfigurationName</code> or <code>InstanceId</code>).</p> <note> <p>The launch template that is specified must be configured for use with an Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a launch template for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    MixedInstancesPolicy: Type.Optional(
      Type.Intersect([
        MixedInstancesPolicySchema,
        Type.Any({
          description:
            'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen19Schema,
        Type.Any({
          description:
            'The ID of the instance used to base the launch configuration on. If specified, Amazon EC2 Auto Scaling uses the configuration values from the specified instance to create a new launch configuration. To get the instance ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html">DescribeInstances</a> API operation. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html">Creating an Auto Scaling group using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    MinSize: Type.Intersect([
      AutoScalingGroupMinSizeSchema,
      Type.Any({ description: 'The minimum size of the group.' }),
    ]),
    MaxSize: Type.Intersect([
      AutoScalingGroupMaxSizeSchema,
      Type.Any({
        description:
          '<p>The maximum size of the group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
      }),
    ]),
    DesiredCapacity: Type.Optional(
      Type.Intersect([
        AutoScalingGroupDesiredCapacitySchema,
        Type.Any({
          description:
            'The desired capacity is the initial capacity of the Auto Scaling group at the time of its creation and the capacity it attempts to maintain. It can scale beyond this capacity if you configure auto scaling. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group. If you do not specify a desired capacity, the default is the minimum size of the group.',
        }),
      ]),
    ),
    DefaultCooldown: Type.Optional(
      Type.Intersect([
        CooldownSchema,
        Type.Any({
          description:
            '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>300</code> seconds</p>',
        }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({
          description:
            'A list of Availability Zones where instances in the Auto Scaling group can be created. Used for launching into the default VPC subnet in each Availability Zone when not using the <code>VPCZoneIdentifier</code> property, or for attaching a network interface when an existing network interface ID is specified in a launch template.',
        }),
      ]),
    ),
    LoadBalancerNames: Type.Optional(
      Type.Intersect([
        LoadBalancerNamesSchema,
        Type.Any({
          description:
            'A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load Balancers, Network Load Balancers, and Gateway Load Balancers, specify the <code>TargetGroupARNs</code> property instead.',
        }),
      ]),
    ),
    TargetGroupARNs: Type.Optional(
      Type.Intersect([
        TargetGroupARNsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with the Auto Scaling group. Instances are registered as targets with the target groups. The target groups receive incoming traffic and route requests to one or more registered targets. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html">Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    HealthCheckType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen32Schema,
        Type.Any({
          description:
            '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
        }),
      ]),
    ),
    HealthCheckGracePeriod: Type.Optional(
      Type.Intersect([
        HealthCheckGracePeriodSchema,
        Type.Any({
          description:
            '<p>The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: <code>0</code> seconds</p>',
        }),
      ]),
    ),
    PlacementGroup: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The name of the placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
        }),
      ]),
    ),
    VPCZoneIdentifier: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen2047Schema,
        Type.Any({
          description:
            'A comma-separated list of subnet IDs for a virtual private cloud (VPC) where instances in the Auto Scaling group can be created. If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
        }),
      ]),
    ),
    TerminationPolicies: Type.Optional(
      Type.Intersect([
        TerminationPoliciesSchema,
        Type.Any({
          description:
            '<p>A policy or a list of policies that are used to select the instance to terminate. These policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
        }),
      ]),
    ),
    NewInstancesProtectedFromScaleIn: Type.Optional(
      Type.Intersect([
        InstanceProtectedSchema,
        Type.Any({
          description:
            'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    CapacityRebalance: Type.Optional(
      Type.Intersect([
        CapacityRebalanceEnabledSchema,
        Type.Any({
          description:
            'Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled. When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of interruption. After launching a new instance, it then terminates an old instance. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    LifecycleHookSpecificationList: Type.Optional(
      Type.Intersect([
        LifecycleHookSpecificationsSchema,
        Type.Any({
          description:
            'One or more lifecycle hooks to add to the Auto Scaling group before instances are launched.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'One or more tags. You can tag your Auto Scaling group and propagate the tags to the Amazon EC2 instances it launches. Tags are not propagated to Amazon EBS volumes. To add tags to Amazon EBS volumes, specify the tags in a launch template but use caution. If the launch template specifies an instance tag with a key that is also specified for the Auto Scaling group, Amazon EC2 Auto Scaling overrides the value of that instance tag with the value specified by the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    ServiceLinkedRoleARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services service on your behalf. By default, Amazon EC2 Auto Scaling uses a service-linked role named <code>AWSServiceRoleForAutoScaling</code>, which it creates if it does not exist. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    MaxInstanceLifetime: Type.Optional(
      Type.Intersect([
        MaxInstanceLifetimeSchema,
        Type.Any({
          description:
            'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    Context: Type.Optional(Type.Intersect([ContextSchema, Type.Any({ description: 'Reserved.' })])),
    DesiredCapacityType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
        }),
      ]),
    ),
    DefaultInstanceWarmup: Type.Optional(
      Type.Intersect([
        DefaultInstanceWarmupSchema,
        Type.Any({
          description:
            '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important> <p>Default: None </p>',
        }),
      ]),
    ),
    TrafficSources: Type.Optional(
      Type.Intersect([
        TrafficSourcesSchema,
        Type.Any({
          description:
            'The list of traffic sources to attach to this Auto Scaling group. You can use any of the following as traffic sources for an Auto Scaling group: Classic Load Balancer, Application Load Balancer, Gateway Load Balancer, Network Load Balancer, and VPC Lattice.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAutoScalingGroupType' },
)

export type CreateAutoScalingGroupType = Static<typeof CreateAutoScalingGroupTypeSchema>

export const CreateLaunchConfigurationTypeSchema = Type.Object(
  {
    LaunchConfigurationName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          'The name of the launch configuration. This name must be unique per Region per account.',
      }),
    ]),
    ImageId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The ID of the Amazon Machine Image (AMI) that was assigned during registration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html">Finding a Linux AMI</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>ImageId</code> is not required.</p>',
        }),
      ]),
    ),
    KeyName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            'The name of the key pair. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description:
            'A list that contains the security group IDs to assign to the instances in the Auto Scaling group. For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_SecurityGroups.html">Control traffic to resources using security groups</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
        }),
      ]),
    ),
    ClassicLinkVPCId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'Available for backward compatibility.' }),
      ]),
    ),
    ClassicLinkVPCSecurityGroups: Type.Optional(
      Type.Intersect([
        ClassicLinkVPCSecurityGroupsSchema,
        Type.Any({ description: 'Available for backward compatibility.' }),
      ]),
    ),
    UserData: Type.Optional(
      Type.Intersect([
        XmlStringUserDataSchema,
        Type.Any({
          description:
            'The user data to make available to the launched EC2 instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Linux) and <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-instance-metadata.html">Instance metadata and user data</a> (Windows). If you are using a command line tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise, you must provide base64-encoded text. User data is limited to 16 KB.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen19Schema,
        Type.Any({
          description:
            '<p>The ID of the instance to use to create the launch configuration. The new launch configuration derives attributes from the instance, except for the block device mapping.</p> <p>To create a launch configuration with a block device mapping or override any other instance attributes, specify them as part of the same request.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-lc-with-instanceID.html">Creating a launch configuration using an EC2 instance</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>Specifies the instance type of the EC2 instance. For information about available instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#AvailableInstanceTypes">Available instance types</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>If you specify <code>InstanceId</code>, an <code>InstanceType</code> is not required.</p>',
        }),
      ]),
    ),
    KernelId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The ID of the kernel associated with the AMI.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
        }),
      ]),
    ),
    RamdiskId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The ID of the RAM disk to select.</p> <note> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedKernels.html">User provided kernels</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> </note>',
        }),
      ]),
    ),
    BlockDeviceMappings: Type.Optional(
      Type.Intersect([
        BlockDeviceMappingsSchema,
        Type.Any({
          description:
            'The block device mapping entries that define the block devices to attach to the instances at launch. By default, the block devices specified in the block device mapping for the AMI are used. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html">Block device mappings</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
        }),
      ]),
    ),
    InstanceMonitoring: Type.Optional(
      Type.Intersect([
        InstanceMonitoringSchema,
        Type.Any({
          description:
            '<p>Controls whether instances in this group are launched with detailed (<code>true</code>) or basic (<code>false</code>) monitoring.</p> <p>The default value is <code>true</code> (enabled).</p> <important> <p>When detailed monitoring is enabled, Amazon CloudWatch generates metrics every minute and your account is charged a fee. When you disable detailed monitoring, CloudWatch generates metrics every 5 minutes. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/latest/userguide/enable-as-instance-metrics.html">Configure Monitoring for Auto Scaling Instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </important>',
        }),
      ]),
    ),
    SpotPrice: Type.Optional(
      Type.Intersect([
        SpotPriceSchema,
        Type.Any({
          description:
            '<p>The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot Instances are launched when the price you specify exceeds the current Spot price. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-template-spot-instances.html">Request Spot Instances for fault-tolerant and flexible applications</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid Range: Minimum value of 0.001</p> <note> <p>When you change your maximum price by creating a new launch configuration, running instances will continue to run as long as the maximum price for those running instances is higher than the current Spot price.</p> </note>',
        }),
      ]),
    ),
    IamInstanceProfile: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1600Schema,
        Type.Any({
          description:
            'The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role for the instance. The instance profile contains the IAM role. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/us-iam-role.html">IAM role for applications that run on Amazon EC2 instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    EbsOptimized: Type.Optional(
      Type.Intersect([
        EbsOptimizedSchema,
        Type.Any({
          description:
            '<p>Specifies whether the launch configuration is optimized for EBS I/O (<code>true</code>) or not (<code>false</code>). The optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal I/O performance. This optimization is not available with all instance types. Additional fees are incurred when you enable EBS optimization for an instance type that is not EBS-optimized by default. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html">Amazon EBS-optimized instances</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>The default value is <code>false</code>.</p>',
        }),
      ]),
    ),
    AssociatePublicIpAddress: Type.Optional(
      Type.Intersect([
        AssociatePublicIpAddressSchema,
        Type.Any({
          description:
            '<p>Specifies whether to assign a public IPv4 address to the group\'s instances. If the instance is launched into a default subnet, the default is to assign a public IPv4 address, unless you disabled the option to assign a public IPv4 address on the subnet. If the instance is launched into a nondefault subnet, the default is not to assign a public IPv4 address, unless you enabled the option to assign a public IPv4 address on the subnet.</p> <p>If you specify <code>true</code>, each instance in the Auto Scaling group receives a unique public IPv4 address. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html">Launching Auto Scaling instances in a VPC</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify this property, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p>',
        }),
      ]),
    ),
    PlacementTenancy: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen64Schema,
        Type.Any({
          description:
            '<p>The tenancy of the instance, either <code>default</code> or <code>dedicated</code>. An instance with <code>dedicated</code> tenancy runs on isolated, single-tenant hardware and can only be launched into a VPC. To launch dedicated instances into a shared tenancy VPC (a VPC with the instance placement tenancy attribute set to <code>default</code>), you must set the value of this property to <code>dedicated</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-dedicated-instances.html">Configuring instance tenancy with Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you specify <code>PlacementTenancy</code>, you must specify at least one subnet for <code>VPCZoneIdentifier</code> when you create your group.</p> <p>Valid values: <code>default</code> | <code>dedicated</code> </p>',
        }),
      ]),
    ),
    MetadataOptions: Type.Optional(
      Type.Intersect([
        InstanceMetadataOptionsSchema,
        Type.Any({
          description:
            'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLaunchConfigurationType' },
)

export type CreateLaunchConfigurationType = Static<typeof CreateLaunchConfigurationTypeSchema>

export const CreateOrUpdateTagsTypeSchema = Type.Object(
  { Tags: Type.Intersect([TagsSchema, Type.Any({ description: 'One or more tags.' })]) },
  { ref: 'CreateOrUpdateTagsType' },
)

export type CreateOrUpdateTagsType = Static<typeof CreateOrUpdateTagsTypeSchema>

export const ForceDeleteSchema = Type.Boolean({ ref: 'ForceDelete' })

export type ForceDelete = Static<typeof ForceDeleteSchema>

export const DeleteAutoScalingGroupTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ForceDelete: Type.Optional(
      Type.Intersect([
        ForceDeleteSchema,
        Type.Any({
          description:
            'Specifies that the group is to be deleted along with all instances associated with the group, without waiting for all instances to be terminated. This action also deletes any outstanding lifecycle actions associated with the group.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAutoScalingGroupType' },
)

export type DeleteAutoScalingGroupType = Static<typeof DeleteAutoScalingGroupTypeSchema>

export const DeleteLifecycleHookTypeSchema = Type.Object(
  {
    LifecycleHookName: Type.Intersect([
      AsciiStringMaxLen255Schema,
      Type.Any({ description: 'The name of the lifecycle hook.' }),
    ]),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
  },
  { ref: 'DeleteLifecycleHookType' },
)

export type DeleteLifecycleHookType = Static<typeof DeleteLifecycleHookTypeSchema>

export const DeleteNotificationConfigurationTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    TopicARN: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Amazon SNS topic.' }),
    ]),
  },
  { ref: 'DeleteNotificationConfigurationType' },
)

export type DeleteNotificationConfigurationType = Static<
  typeof DeleteNotificationConfigurationTypeSchema
>

export const DeletePolicyTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    PolicyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name or Amazon Resource Name (ARN) of the policy.' }),
    ]),
  },
  { ref: 'DeletePolicyType' },
)

export type DeletePolicyType = Static<typeof DeletePolicyTypeSchema>

export const DeleteScheduledActionTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ScheduledActionName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the action to delete.' }),
    ]),
  },
  { ref: 'DeleteScheduledActionType' },
)

export type DeleteScheduledActionType = Static<typeof DeleteScheduledActionTypeSchema>

export const DeleteTagsTypeSchema = Type.Object(
  { Tags: Type.Intersect([TagsSchema, Type.Any({ description: 'One or more tags.' })]) },
  { ref: 'DeleteTagsType' },
)

export type DeleteTagsType = Static<typeof DeleteTagsTypeSchema>

export const DeleteWarmPoolTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ForceDelete: Type.Optional(
      Type.Intersect([
        ForceDeleteSchema,
        Type.Any({
          description:
            'Specifies that the warm pool is to be deleted along with all of its associated instances, without waiting for all instances to be terminated. This parameter also deletes any outstanding lifecycle actions associated with the warm pool instances.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteWarmPoolType' },
)

export type DeleteWarmPoolType = Static<typeof DeleteWarmPoolTypeSchema>

export const DescribeAutoScalingInstancesTypeSchema = Type.Object(
  {
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdsSchema,
        Type.Any({
          description:
            '<p>The IDs of the instances. If you omit this property, all Auto Scaling instances are described. If you specify an ID that does not exist, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>50</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAutoScalingInstancesType' },
)

export type DescribeAutoScalingInstancesType = Static<typeof DescribeAutoScalingInstancesTypeSchema>

export const InstanceRefreshIdsSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'InstanceRefreshIds',
})

export type InstanceRefreshIds = Static<typeof InstanceRefreshIdsSchema>

export const DescribeInstanceRefreshesTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    InstanceRefreshIds: Type.Optional(
      Type.Intersect([
        InstanceRefreshIdsSchema,
        Type.Any({ description: 'One or more instance refresh IDs.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstanceRefreshesType' },
)

export type DescribeInstanceRefreshesType = Static<typeof DescribeInstanceRefreshesTypeSchema>

export const LifecycleHookNamesSchema = Type.Array(AsciiStringMaxLen255Schema, {
  ref: 'LifecycleHookNames',
  maxItems: 50,
})

export type LifecycleHookNames = Static<typeof LifecycleHookNamesSchema>

export const DescribeLifecycleHooksTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    LifecycleHookNames: Type.Optional(
      Type.Intersect([
        LifecycleHookNamesSchema,
        Type.Any({
          description:
            'The names of one or more lifecycle hooks. If you omit this property, all lifecycle hooks are described.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLifecycleHooksType' },
)

export type DescribeLifecycleHooksType = Static<typeof DescribeLifecycleHooksTypeSchema>

export const DescribeLoadBalancerTargetGroupsRequestSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLoadBalancerTargetGroupsRequest' },
)

export type DescribeLoadBalancerTargetGroupsRequest = Static<
  typeof DescribeLoadBalancerTargetGroupsRequestSchema
>

export const DescribeLoadBalancersRequestSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLoadBalancersRequest' },
)

export type DescribeLoadBalancersRequest = Static<typeof DescribeLoadBalancersRequestSchema>

export const DescribeNotificationConfigurationsTypeSchema = Type.Object(
  {
    AutoScalingGroupNames: Type.Optional(
      Type.Intersect([
        AutoScalingGroupNamesSchema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeNotificationConfigurationsType' },
)

export type DescribeNotificationConfigurationsType = Static<
  typeof DescribeNotificationConfigurationsTypeSchema
>

export const PolicyNamesSchema = Type.Array(ResourceNameSchema, { ref: 'PolicyNames' })

export type PolicyNames = Static<typeof PolicyNamesSchema>

export const PolicyTypesSchema = Type.Array(XmlStringMaxLen64Schema, { ref: 'PolicyTypes' })

export type PolicyTypes = Static<typeof PolicyTypesSchema>

export const DescribePoliciesTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    PolicyNames: Type.Optional(
      Type.Intersect([
        PolicyNamesSchema,
        Type.Any({
          description:
            '<p>The names of one or more policies. If you omit this property, all policies are described. If a group name is provided, the results are limited to that group. If you specify an unknown policy name, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 items.</p>',
        }),
      ]),
    ),
    PolicyTypes: Type.Optional(
      Type.Intersect([
        PolicyTypesSchema,
        Type.Any({
          description:
            'One or more policy types. The valid values are <code>SimpleScaling</code>, <code>StepScaling</code>, <code>TargetTrackingScaling</code>, and <code>PredictiveScaling</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to be returned with each call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePoliciesType' },
)

export type DescribePoliciesType = Static<typeof DescribePoliciesTypeSchema>

export const IncludeDeletedGroupsSchema = Type.Boolean({ ref: 'IncludeDeletedGroups' })

export type IncludeDeletedGroups = Static<typeof IncludeDeletedGroupsSchema>

export const DescribeScalingActivitiesTypeSchema = Type.Object(
  {
    ActivityIds: Type.Optional(
      Type.Intersect([
        ActivityIdsSchema,
        Type.Any({
          description:
            '<p>The activity IDs of the desired scaling activities. If you omit this property, all activities for the past six weeks are described. If unknown activities are requested, they are ignored with no error. If you specify an Auto Scaling group, the results are limited to that group.</p> <p>Array Members: Maximum number of 50 IDs.</p>',
        }),
      ]),
    ),
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    IncludeDeletedGroups: Type.Optional(
      Type.Intersect([
        IncludeDeletedGroupsSchema,
        Type.Any({
          description:
            'Indicates whether to include scaling activity from deleted Auto Scaling groups.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>100</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeScalingActivitiesType' },
)

export type DescribeScalingActivitiesType = Static<typeof DescribeScalingActivitiesTypeSchema>

export const DescribeScheduledActionsTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    ScheduledActionNames: Type.Optional(
      Type.Intersect([
        ScheduledActionNamesSchema,
        Type.Any({
          description:
            '<p>The names of one or more scheduled actions. If you omit this property, all scheduled actions are described. If you specify an unknown scheduled action, it is ignored with no error.</p> <p>Array Members: Maximum number of 50 actions.</p>',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description:
            'The earliest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description:
            'The latest scheduled start time to return. If scheduled action names are provided, this property is ignored.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeScheduledActionsType' },
)

export type DescribeScheduledActionsType = Static<typeof DescribeScheduledActionsTypeSchema>

export const DescribeTagsTypeSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'One or more filters to scope the tags to return. The maximum number of filters per filter type (for example, <code>auto-scaling-group</code>) is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTagsType' },
)

export type DescribeTagsType = Static<typeof DescribeTagsTypeSchema>

export const DescribeTrafficSourcesRequestSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    TrafficSourceType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The traffic source type that you want to describe.</p> <p>The following lists the valid values:</p> <ul> <li> <p> <code>elb</code> if the traffic source is a Classic Load Balancer.</p> </li> <li> <p> <code>elbv2</code> if the traffic source is a Application Load Balancer, Gateway Load Balancer, or Network Load Balancer.</p> </li> <li> <p> <code>vpc-lattice</code> if the traffic source is VPC Lattice.</p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The maximum value is <code>50</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTrafficSourcesRequest' },
)

export type DescribeTrafficSourcesRequest = Static<typeof DescribeTrafficSourcesRequestSchema>

export const DescribeWarmPoolTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of instances to return with this call. The maximum value is <code>50</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of instances to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWarmPoolType' },
)

export type DescribeWarmPoolType = Static<typeof DescribeWarmPoolTypeSchema>

export const ShouldDecrementDesiredCapacitySchema = Type.Boolean({
  ref: 'ShouldDecrementDesiredCapacity',
})

export type ShouldDecrementDesiredCapacity = Static<typeof ShouldDecrementDesiredCapacitySchema>

export const DetachInstancesQuerySchema = Type.Object(
  {
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdsSchema,
        Type.Any({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
      ]),
    ),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ShouldDecrementDesiredCapacity: Type.Intersect([
      ShouldDecrementDesiredCapacitySchema,
      Type.Any({
        description:
          'Indicates whether the Auto Scaling group decrements the desired capacity value by the number of instances detached.',
      }),
    ]),
  },
  { ref: 'DetachInstancesQuery' },
)

export type DetachInstancesQuery = Static<typeof DetachInstancesQuerySchema>

export const DetachLoadBalancerTargetGroupsTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    TargetGroupARNs: Type.Intersect([
      TargetGroupARNsSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARN) of the target groups. You can specify up to 10 target groups.',
      }),
    ]),
  },
  { ref: 'DetachLoadBalancerTargetGroupsType' },
)

export type DetachLoadBalancerTargetGroupsType = Static<
  typeof DetachLoadBalancerTargetGroupsTypeSchema
>

export const DetachLoadBalancersTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    LoadBalancerNames: Type.Intersect([
      LoadBalancerNamesSchema,
      Type.Any({
        description: 'The names of the load balancers. You can specify up to 10 load balancers.',
      }),
    ]),
  },
  { ref: 'DetachLoadBalancersType' },
)

export type DetachLoadBalancersType = Static<typeof DetachLoadBalancersTypeSchema>

export const DetachTrafficSourcesTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    TrafficSources: Type.Intersect([
      TrafficSourcesSchema,
      Type.Any({
        description:
          'The unique identifiers of one or more traffic sources. You can specify up to 10 traffic sources.',
      }),
    ]),
  },
  { ref: 'DetachTrafficSourcesType' },
)

export type DetachTrafficSourcesType = Static<typeof DetachTrafficSourcesTypeSchema>

export const MetricsSchema = Type.Array(XmlStringMaxLen255Schema, { ref: 'Metrics' })

export type Metrics = Static<typeof MetricsSchema>

export const DisableMetricsCollectionQuerySchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description:
            '<p>Identifies the metrics to disable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you omit this property, all metrics are disabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DisableMetricsCollectionQuery' },
)

export type DisableMetricsCollectionQuery = Static<typeof DisableMetricsCollectionQuerySchema>

export const EnableMetricsCollectionQuerySchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description:
            '<p>Identifies the metrics to enable.</p> <p>You can specify one or more of the following metrics:</p> <ul> <li> <p> <code>GroupMinSize</code> </p> </li> <li> <p> <code>GroupMaxSize</code> </p> </li> <li> <p> <code>GroupDesiredCapacity</code> </p> </li> <li> <p> <code>GroupInServiceInstances</code> </p> </li> <li> <p> <code>GroupPendingInstances</code> </p> </li> <li> <p> <code>GroupStandbyInstances</code> </p> </li> <li> <p> <code>GroupTerminatingInstances</code> </p> </li> <li> <p> <code>GroupTotalInstances</code> </p> </li> <li> <p> <code>GroupInServiceCapacity</code> </p> </li> <li> <p> <code>GroupPendingCapacity</code> </p> </li> <li> <p> <code>GroupStandbyCapacity</code> </p> </li> <li> <p> <code>GroupTerminatingCapacity</code> </p> </li> <li> <p> <code>GroupTotalCapacity</code> </p> </li> <li> <p> <code>WarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>WarmPoolWarmedCapacity</code> </p> </li> <li> <p> <code>WarmPoolPendingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTerminatingCapacity</code> </p> </li> <li> <p> <code>WarmPoolTotalCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolDesiredCapacity</code> </p> </li> <li> <p> <code>GroupAndWarmPoolTotalCapacity</code> </p> </li> </ul> <p>If you specify <code>Granularity</code> and don\'t specify any metrics, all metrics are enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html#as-group-metrics">Auto Scaling group metrics</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    Granularity: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({
        description:
          'The frequency at which Amazon EC2 Auto Scaling sends aggregated data to CloudWatch. The only valid value is <code>1Minute</code>.',
      }),
    ]),
  },
  { ref: 'EnableMetricsCollectionQuery' },
)

export type EnableMetricsCollectionQuery = Static<typeof EnableMetricsCollectionQuerySchema>

export const EnterStandbyQuerySchema = Type.Object(
  {
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdsSchema,
        Type.Any({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
      ]),
    ),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ShouldDecrementDesiredCapacity: Type.Intersect([
      ShouldDecrementDesiredCapacitySchema,
      Type.Any({
        description:
          'Indicates whether to decrement the desired capacity of the Auto Scaling group by the number of instances moved to <code>Standby</code> mode.',
      }),
    ]),
  },
  { ref: 'EnterStandbyQuery' },
)

export type EnterStandbyQuery = Static<typeof EnterStandbyQuerySchema>

export const HonorCooldownSchema = Type.Boolean({ ref: 'HonorCooldown' })

export type HonorCooldown = Static<typeof HonorCooldownSchema>

export const ExecutePolicyTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({ description: 'The name of the Auto Scaling group.' }),
      ]),
    ),
    PolicyName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name or ARN of the policy.' }),
    ]),
    HonorCooldown: Type.Optional(
      Type.Intersect([
        HonorCooldownSchema,
        Type.Any({
          description:
            '<p>Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before executing the policy.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    MetricValue: Type.Optional(
      Type.Intersect([
        MetricScaleSchema,
        Type.Any({
          description:
            "<p>The metric value to compare to <code>BreachThreshold</code>. This enables you to execute a policy of type <code>StepScaling</code> and determine which step adjustment to use. For example, if the breach threshold is 50 and you want to use a step adjustment with a lower bound of 0 and an upper bound of 10, you can set the metric value to 59.</p> <p>If you specify a metric value that doesn't correspond to a step adjustment for the policy, the call returns an error.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>",
        }),
      ]),
    ),
    BreachThreshold: Type.Optional(
      Type.Intersect([
        MetricScaleSchema,
        Type.Any({
          description:
            '<p>The breach threshold for the alarm.</p> <p>Required if the policy type is <code>StepScaling</code> and not supported otherwise.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ExecutePolicyType' },
)

export type ExecutePolicyType = Static<typeof ExecutePolicyTypeSchema>

export const ExitStandbyQuerySchema = Type.Object(
  {
    InstanceIds: Type.Optional(
      Type.Intersect([
        InstanceIdsSchema,
        Type.Any({ description: 'The IDs of the instances. You can specify up to 20 instances.' }),
      ]),
    ),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
  },
  { ref: 'ExitStandbyQuery' },
)

export type ExitStandbyQuery = Static<typeof ExitStandbyQuerySchema>

export const GetPredictiveScalingForecastTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    PolicyName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the policy.' }),
    ]),
    StartTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({
        description:
          'The inclusive start time of the time range for the forecast data to get. At most, the date and time can be one year before the current date and time.',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampTypeSchema,
      Type.Any({
        description:
          '<p>The exclusive end time of the time range for the forecast data to get. The maximum time duration between the start and end time is 30 days. </p> <p>Although this parameter can accept a date and time that is more than two days in the future, the availability of forecast data has limits. Amazon EC2 Auto Scaling only issues forecasts for periods of two days in advance.</p>',
      }),
    ]),
  },
  { ref: 'GetPredictiveScalingForecastType' },
)

export type GetPredictiveScalingForecastType = Static<typeof GetPredictiveScalingForecastTypeSchema>

export const LaunchConfigurationNameTypeSchema = Type.Object(
  {
    LaunchConfigurationName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the launch configuration.' }),
    ]),
  },
  { ref: 'LaunchConfigurationNameType' },
)

export type LaunchConfigurationNameType = Static<typeof LaunchConfigurationNameTypeSchema>

export const LaunchConfigurationNamesSchema = Type.Array(XmlStringMaxLen255Schema, {
  ref: 'LaunchConfigurationNames',
})

export type LaunchConfigurationNames = Static<typeof LaunchConfigurationNamesSchema>

export const LaunchConfigurationNamesTypeSchema = Type.Object(
  {
    LaunchConfigurationNames: Type.Optional(
      Type.Intersect([
        LaunchConfigurationNamesSchema,
        Type.Any({
          description:
            '<p>The launch configuration names. If you omit this property, all launch configurations are described.</p> <p>Array Members: Maximum number of 50 items.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        XmlStringSchema,
        Type.Any({
          description:
            'The token for the next set of items to return. (You received this token from a previous call.)',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        MaxRecordsSchema,
        Type.Any({
          description:
            'The maximum number of items to return with this call. The default value is <code>50</code> and the maximum value is <code>100</code>.',
        }),
      ]),
    ),
  },
  { ref: 'LaunchConfigurationNamesType' },
)

export type LaunchConfigurationNamesType = Static<typeof LaunchConfigurationNamesTypeSchema>

export const ProcessNamesSchema = Type.Array(XmlStringMaxLen255Schema, { ref: 'ProcessNames' })

export type ProcessNames = Static<typeof ProcessNamesSchema>

export const ProtectedFromScaleInSchema = Type.Boolean({ ref: 'ProtectedFromScaleIn' })

export type ProtectedFromScaleIn = Static<typeof ProtectedFromScaleInSchema>

export const PutLifecycleHookTypeSchema = Type.Object(
  {
    LifecycleHookName: Type.Intersect([
      AsciiStringMaxLen255Schema,
      Type.Any({ description: 'The name of the lifecycle hook.' }),
    ]),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    LifecycleTransition: Type.Optional(
      Type.Intersect([
        LifecycleTransitionSchema,
        Type.Any({
          description:
            '<p>The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.</p> <ul> <li> <p>To create a lifecycle hook for scale-out events, specify <code>autoscaling:EC2_INSTANCE_LAUNCHING</code>.</p> </li> <li> <p>To create a lifecycle hook for scale-in events, specify <code>autoscaling:EC2_INSTANCE_TERMINATING</code>.</p> </li> </ul> <p>Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that allows the Auto Scaling group to publish to the specified notification target.</p> <p>Valid only if the notification target is an Amazon SNS topic or an Amazon SQS queue. Required for new lifecycle hooks, but optional when updating existing hooks.</p>',
        }),
      ]),
    ),
    NotificationTargetARN: Type.Optional(
      Type.Intersect([
        NotificationTargetResourceNameSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to notify you when an instance is in a wait state for the lifecycle hook. You can specify either an Amazon SNS topic or an Amazon SQS queue.</p> <p>If you specify an empty string, this overrides the current ARN.</p> <p>This operation uses the JSON format when sending notifications to an Amazon SQS queue, and an email key-value pair format when sending notifications to an Amazon SNS topic.</p> <p>When you specify a notification target, Amazon EC2 Auto Scaling sends it a test message. Test messages contain the following additional key-value pair: <code>"Event": "autoscaling:TEST_NOTIFICATION"</code>.</p>',
        }),
      ]),
    ),
    NotificationMetadata: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen1023Schema,
        Type.Any({
          description:
            'Additional information that you want to include any time Amazon EC2 Auto Scaling sends a message to the notification target.',
        }),
      ]),
    ),
    HeartbeatTimeout: Type.Optional(
      Type.Intersect([
        HeartbeatTimeoutSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is from <code>30</code> to <code>7200</code> seconds. The default value is <code>3600</code> seconds (1 hour).',
        }),
      ]),
    ),
    DefaultResult: Type.Optional(
      Type.Intersect([
        LifecycleActionResultSchema,
        Type.Any({
          description:
            '<p>The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an unexpected failure occurs. The default value is <code>ABANDON</code>.</p> <p>Valid values: <code>CONTINUE</code> | <code>ABANDON</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'PutLifecycleHookType' },
)

export type PutLifecycleHookType = Static<typeof PutLifecycleHookTypeSchema>

export const PutNotificationConfigurationTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    TopicARN: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Amazon SNS topic.' }),
    ]),
    NotificationTypes: Type.Intersect([
      AutoScalingNotificationTypesSchema,
      Type.Any({
        description:
          'The type of event that causes the notification to be sent. To query the notification types supported by Amazon EC2 Auto Scaling, call the <a>DescribeAutoScalingNotificationTypes</a> API.',
      }),
    ]),
  },
  { ref: 'PutNotificationConfigurationType' },
)

export type PutNotificationConfigurationType = Static<typeof PutNotificationConfigurationTypeSchema>

export const PutScalingPolicyTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    PolicyName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the policy.' }),
    ]),
    PolicyType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen64Schema,
        Type.Any({
          description:
            '<p>One of the following policy types: </p> <ul> <li> <p> <code>TargetTrackingScaling</code> </p> </li> <li> <p> <code>StepScaling</code> </p> </li> <li> <p> <code>SimpleScaling</code> (default)</p> </li> <li> <p> <code>PredictiveScaling</code> </p> </li> </ul>',
        }),
      ]),
    ),
    AdjustmentType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>Specifies how the scaling adjustment is interpreted (for example, an absolute number or a percentage). The valid values are <code>ChangeInCapacity</code>, <code>ExactCapacity</code>, and <code>PercentChangeInCapacity</code>.</p> <p>Required if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    MinAdjustmentStep: Type.Optional(
      Type.Intersect([
        MinAdjustmentStepSchema,
        Type.Any({
          description:
            'Available for backward compatibility. Use <code>MinAdjustmentMagnitude</code> instead.',
        }),
      ]),
    ),
    MinAdjustmentMagnitude: Type.Optional(
      Type.Intersect([
        MinAdjustmentMagnitudeSchema,
        Type.Any({
          description:
            '<p>The minimum value to scale by when the adjustment type is <code>PercentChangeInCapacity</code>. For example, suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent and you specify a <code>MinAdjustmentMagnitude</code> of 2. If the group has 4 instances and the scaling policy is performed, 25 percent of 4 is 1. However, because you specified a <code>MinAdjustmentMagnitude</code> of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances.</p> <p>Valid only if the policy type is <code>StepScaling</code> or <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html#as-scaling-adjustment">Scaling adjustment types</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Some Auto Scaling groups use instance weights. In this case, set the <code>MinAdjustmentMagnitude</code> to a value that is at least as large as your largest instance weight.</p> </note>',
        }),
      ]),
    ),
    ScalingAdjustment: Type.Optional(
      Type.Intersect([
        PolicyIncrementSchema,
        Type.Any({
          description:
            '<p>The amount by which to scale, based on the specified adjustment type. A positive value adds to the current capacity while a negative number removes from the current capacity. For exact capacity, you must specify a non-negative value.</p> <p>Required if the policy type is <code>SimpleScaling</code>. (Not used with any other policy type.) </p>',
        }),
      ]),
    ),
    Cooldown: Type.Optional(
      Type.Intersect([
        CooldownSchema,
        Type.Any({
          description:
            '<p>A cooldown period, in seconds, that applies to a specific simple scaling policy. When a cooldown period is specified here, it overrides the default cooldown.</p> <p>Valid only if the policy type is <code>SimpleScaling</code>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Default: None</p>',
        }),
      ]),
    ),
    MetricAggregationType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen32Schema,
        Type.Any({
          description:
            '<p>The aggregation type for the CloudWatch metrics. The valid values are <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code>. If the aggregation type is null, the value is treated as <code>Average</code>.</p> <p>Valid only if the policy type is <code>StepScaling</code>.</p>',
        }),
      ]),
    ),
    StepAdjustments: Type.Optional(
      Type.Intersect([
        StepAdjustmentsSchema,
        Type.Any({
          description:
            '<p>A set of adjustments that enable you to scale based on the size of the alarm breach.</p> <p>Required if the policy type is <code>StepScaling</code>. (Not used with any other policy type.) </p>',
        }),
      ]),
    ),
    EstimatedInstanceWarmup: Type.Optional(
      Type.Intersect([
        EstimatedInstanceWarmupSchema,
        Type.Any({
          description:
            '<p> <i>Not needed if the default instance warmup is defined for the group.</i> </p> <p>The estimated time, in seconds, until a newly launched instance can contribute to the CloudWatch metrics. This warm-up period applies to instances launched due to a specific target tracking or step scaling policy. When a warm-up period is specified here, it overrides the default instance warmup.</p> <p>Valid only if the policy type is <code>TargetTrackingScaling</code> or <code>StepScaling</code>.</p> <note> <p>The default is to use the value for the default instance warmup defined for the group. If default instance warmup is null, then <code>EstimatedInstanceWarmup</code> falls back to the value of default cooldown.</p> </note>',
        }),
      ]),
    ),
    TargetTrackingConfiguration: Type.Optional(
      Type.Intersect([
        TargetTrackingConfigurationSchema,
        Type.Any({
          description:
            '<p>A target tracking scaling policy. Provides support for predefined or custom metrics.</p> <p>The following predefined metrics are available:</p> <ul> <li> <p> <code>ASGAverageCPUUtilization</code> </p> </li> <li> <p> <code>ASGAverageNetworkIn</code> </p> </li> <li> <p> <code>ASGAverageNetworkOut</code> </p> </li> <li> <p> <code>ALBRequestCountPerTarget</code> </p> </li> </ul> <p>If you specify <code>ALBRequestCountPerTarget</code> for the metric, you must specify the <code>ResourceLabel</code> property with the <code>PredefinedMetricSpecification</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_TargetTrackingConfiguration.html">TargetTrackingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>TargetTrackingScaling</code>.</p>',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        ScalingPolicyEnabledSchema,
        Type.Any({
          description:
            'Indicates whether the scaling policy is enabled or disabled. The default is enabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enable-disable-scaling-policy.html">Disabling a scaling policy for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    PredictiveScalingConfiguration: Type.Optional(
      Type.Intersect([
        PredictiveScalingConfigurationSchema,
        Type.Any({
          description:
            '<p>A predictive scaling policy. Provides support for predefined and custom metrics.</p> <p>Predefined metrics include CPU utilization, network in/out, and the Application Load Balancer request count.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_PredictiveScalingConfiguration.html">PredictiveScalingConfiguration</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p> <p>Required if the policy type is <code>PredictiveScaling</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutScalingPolicyType' },
)

export type PutScalingPolicyType = Static<typeof PutScalingPolicyTypeSchema>

export const PutScheduledUpdateGroupActionTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ScheduledActionName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of this scaling action.' }),
    ]),
    Time: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({ description: 'This property is no longer used.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description:
            '<p>The date and time for this action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and in quotes (for example, <code>"2021-06-01T00:00:00Z"</code>).</p> <p>If you specify <code>Recurrence</code> and <code>StartTime</code>, Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on the specified recurrence.</p>',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampTypeSchema,
        Type.Any({
          description:
            'The date and time for the recurring schedule to end, in UTC. For example, <code>"2021-06-01T00:00:00Z"</code>.',
        }),
      ]),
    ),
    Recurrence: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The recurring schedule for this action. This format consists of five fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in quotes (for example, <code>"30 0 1 1,6,12 *"</code>). For more information about this format, see <a href="http://crontab.org">Crontab</a>.</p> <p>When <code>StartTime</code> and <code>EndTime</code> are specified with <code>Recurrence</code>, they form the boundaries of when the recurring action starts and stops.</p> <p>Cron expressions use Universal Coordinated Time (UTC) by default.</p>',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMinSizeSchema,
        Type.Any({ description: 'The minimum size of the Auto Scaling group.' }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMaxSizeSchema,
        Type.Any({ description: 'The maximum size of the Auto Scaling group.' }),
      ]),
    ),
    DesiredCapacity: Type.Optional(
      Type.Intersect([
        AutoScalingGroupDesiredCapacitySchema,
        Type.Any({
          description:
            '<p>The desired capacity is the initial capacity of the Auto Scaling group after the scheduled action runs and the capacity it attempts to maintain. It can scale beyond this capacity if you add more scaling conditions. </p> <note> <p>You must specify at least one of the following properties: <code>MaxSize</code>, <code>MinSize</code>, or <code>DesiredCapacity</code>. </p> </note>',
        }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by default. </p> <p>Valid values are the canonical names of the IANA time zones, derived from the IANA Time Zone Database (such as <code>Etc/GMT+9</code> or <code>Pacific/Tahiti</code>). For more information, see <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">https://en.wikipedia.org/wiki/List_of_tz_database_time_zones</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutScheduledUpdateGroupActionType' },
)

export type PutScheduledUpdateGroupActionType = Static<
  typeof PutScheduledUpdateGroupActionTypeSchema
>

export const PutWarmPoolTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    MaxGroupPreparedCapacity: Type.Optional(
      Type.Intersect([
        MaxGroupPreparedCapacitySchema,
        Type.Any({
          description:
            "<p>Specifies the maximum number of instances that are allowed to be in the warm pool or in any state except <code>Terminated</code> for the Auto Scaling group. This is an optional property. Specify it only if you do not want the warm pool size to be determined by the difference between the group's maximum capacity and its desired capacity. </p> <important> <p>If a value for <code>MaxGroupPreparedCapacity</code> is not specified, Amazon EC2 Auto Scaling launches and maintains the difference between the group's maximum capacity and its desired capacity. If you specify a value for <code>MaxGroupPreparedCapacity</code>, Amazon EC2 Auto Scaling uses the difference between the <code>MaxGroupPreparedCapacity</code> and the desired capacity instead. </p> <p>The size of the warm pool is dynamic. Only when <code>MaxGroupPreparedCapacity</code> and <code>MinSize</code> are set to the same value does the warm pool have an absolute size.</p> </important> <p>If the desired capacity of the Auto Scaling group is higher than the <code>MaxGroupPreparedCapacity</code>, the capacity of the warm pool is 0, unless you specify a value for <code>MinSize</code>. To remove a value that you previously set, include the property but specify -1 for the value. </p>",
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        WarmPoolMinSizeSchema,
        Type.Any({
          description:
            'Specifies the minimum number of instances to maintain in the warm pool. This helps you to ensure that there is always a certain number of warmed instances available to handle traffic spikes. Defaults to 0 if not specified.',
        }),
      ]),
    ),
    PoolState: Type.Optional(
      Type.Intersect([
        WarmPoolStateSchema,
        Type.Any({
          description:
            'Sets the instance state to transition to after the lifecycle actions are complete. Default is <code>Stopped</code>.',
        }),
      ]),
    ),
    InstanceReusePolicy: Type.Optional(
      Type.Intersect([
        InstanceReusePolicySchema,
        Type.Any({
          description:
            'Indicates whether instances in the Auto Scaling group can be returned to the warm pool on scale in. The default is to terminate instances in the Auto Scaling group when the group scales in.',
        }),
      ]),
    ),
  },
  { ref: 'PutWarmPoolType' },
)

export type PutWarmPoolType = Static<typeof PutWarmPoolTypeSchema>

export const RecordLifecycleActionHeartbeatTypeSchema = Type.Object(
  {
    LifecycleHookName: Type.Intersect([
      AsciiStringMaxLen255Schema,
      Type.Any({ description: 'The name of the lifecycle hook.' }),
    ]),
    AutoScalingGroupName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    LifecycleActionToken: Type.Optional(
      Type.Intersect([
        LifecycleActionTokenSchema,
        Type.Any({
          description:
            'A token that uniquely identifies a specific lifecycle action associated with an instance. Amazon EC2 Auto Scaling sends this token to the notification target that you specified when you created the lifecycle hook.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen19Schema,
        Type.Any({ description: 'The ID of the instance.' }),
      ]),
    ),
  },
  { ref: 'RecordLifecycleActionHeartbeatType' },
)

export type RecordLifecycleActionHeartbeatType = Static<
  typeof RecordLifecycleActionHeartbeatTypeSchema
>

export const RefreshStrategySchema = Type.Literal('Rolling', { ref: 'RefreshStrategy' })

export type RefreshStrategy = Static<typeof RefreshStrategySchema>

export const RollbackInstanceRefreshTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
  },
  { ref: 'RollbackInstanceRefreshType' },
)

export type RollbackInstanceRefreshType = Static<typeof RollbackInstanceRefreshTypeSchema>

export const ScalingProcessQuerySchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ScalingProcesses: Type.Optional(
      Type.Intersect([
        ProcessNamesSchema,
        Type.Any({
          description:
            '<p>One or more of the following processes:</p> <ul> <li> <p> <code>Launch</code> </p> </li> <li> <p> <code>Terminate</code> </p> </li> <li> <p> <code>AddToLoadBalancer</code> </p> </li> <li> <p> <code>AlarmNotification</code> </p> </li> <li> <p> <code>AZRebalance</code> </p> </li> <li> <p> <code>HealthCheck</code> </p> </li> <li> <p> <code>InstanceRefresh</code> </p> </li> <li> <p> <code>ReplaceUnhealthy</code> </p> </li> <li> <p> <code>ScheduledActions</code> </p> </li> </ul> <p>If you omit this property, all processes are specified.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ScalingProcessQuery' },
)

export type ScalingProcessQuery = Static<typeof ScalingProcessQuerySchema>

export const SetDesiredCapacityTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    DesiredCapacity: Type.Intersect([
      AutoScalingGroupDesiredCapacitySchema,
      Type.Any({
        description:
          'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain.',
      }),
    ]),
    HonorCooldown: Type.Optional(
      Type.Intersect([
        HonorCooldownSchema,
        Type.Any({
          description:
            'Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before initiating a scaling activity to set your Auto Scaling group to its new capacity. By default, Amazon EC2 Auto Scaling does not honor the cooldown period during manual scaling activities.',
        }),
      ]),
    ),
  },
  { ref: 'SetDesiredCapacityType' },
)

export type SetDesiredCapacityType = Static<typeof SetDesiredCapacityTypeSchema>

export const ShouldRespectGracePeriodSchema = Type.Boolean({ ref: 'ShouldRespectGracePeriod' })

export type ShouldRespectGracePeriod = Static<typeof ShouldRespectGracePeriodSchema>

export const SetInstanceHealthQuerySchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      XmlStringMaxLen19Schema,
      Type.Any({ description: 'The ID of the instance.' }),
    ]),
    HealthStatus: Type.Intersect([
      XmlStringMaxLen32Schema,
      Type.Any({
        description:
          'The health status of the instance. Set to <code>Healthy</code> to have the instance remain in service. Set to <code>Unhealthy</code> to have the instance be out of service. Amazon EC2 Auto Scaling terminates and replaces the unhealthy instance.',
      }),
    ]),
    ShouldRespectGracePeriod: Type.Optional(
      Type.Intersect([
        ShouldRespectGracePeriodSchema,
        Type.Any({
          description:
            '<p>If the Auto Scaling group of the specified instance has a <code>HealthCheckGracePeriod</code> specified for the group, by default, this call respects the grace period. Set this to <code>False</code>, to have the call not respect the grace period associated with the group.</p> <p>For more information about the health check grace period, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_CreateAutoScalingGroup.html">CreateAutoScalingGroup</a> in the <i>Amazon EC2 Auto Scaling API Reference</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SetInstanceHealthQuery' },
)

export type SetInstanceHealthQuery = Static<typeof SetInstanceHealthQuerySchema>

export const SetInstanceProtectionQuerySchema = Type.Object(
  {
    InstanceIds: Type.Intersect([
      InstanceIdsSchema,
      Type.Any({ description: 'One or more instance IDs. You can specify up to 50 instances.' }),
    ]),
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    ProtectedFromScaleIn: Type.Intersect([
      ProtectedFromScaleInSchema,
      Type.Any({
        description:
          'Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when scaling in.',
      }),
    ]),
  },
  { ref: 'SetInstanceProtectionQuery' },
)

export type SetInstanceProtectionQuery = Static<typeof SetInstanceProtectionQuerySchema>

export const StartInstanceRefreshTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    Strategy: Type.Optional(
      Type.Intersect([
        RefreshStrategySchema,
        Type.Any({
          description:
            'The strategy to use for the instance refresh. The only valid value is <code>Rolling</code>.',
        }),
      ]),
    ),
    DesiredConfiguration: Type.Optional(
      Type.Intersect([
        DesiredConfigurationSchema,
        Type.Any({
          description:
            "<p>The desired configuration. For example, the desired configuration can specify a new launch template or a new version of the current launch template.</p> <p>Once the instance refresh succeeds, Amazon EC2 Auto Scaling updates the settings of the Auto Scaling group to reflect the new desired configuration. </p> <note> <p>When you specify a new launch template or a new version of the current launch template for your desired configuration, consider enabling the <code>SkipMatching</code> property in preferences. If it's enabled, Amazon EC2 Auto Scaling skips replacing instances that already use the specified launch template and instance types. This can help you reduce the number of replacements that are required to apply updates. </p> </note>",
        }),
      ]),
    ),
    Preferences: Type.Optional(
      Type.Intersect([
        RefreshPreferencesSchema,
        Type.Any({
          description:
            '<p>Sets your preferences for the instance refresh so that it performs as expected when you start it. Includes the instance warmup time, the minimum healthy percentage, and the behaviors that you want Amazon EC2 Auto Scaling to use if instances that are in <code>Standby</code> state or protected from scale in are found. You can also choose to enable additional features, such as the following:</p> <ul> <li> <p>Auto rollback</p> </li> <li> <p>Checkpoints</p> </li> <li> <p>CloudWatch alarms</p> </li> <li> <p>Skip matching</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartInstanceRefreshType' },
)

export type StartInstanceRefreshType = Static<typeof StartInstanceRefreshTypeSchema>

export const TerminateInstanceInAutoScalingGroupTypeSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      XmlStringMaxLen19Schema,
      Type.Any({ description: 'The ID of the instance.' }),
    ]),
    ShouldDecrementDesiredCapacity: Type.Intersect([
      ShouldDecrementDesiredCapacitySchema,
      Type.Any({
        description:
          'Indicates whether terminating the instance also decrements the size of the Auto Scaling group.',
      }),
    ]),
  },
  { ref: 'TerminateInstanceInAutoScalingGroupType' },
)

export type TerminateInstanceInAutoScalingGroupType = Static<
  typeof TerminateInstanceInAutoScalingGroupTypeSchema
>

export const UpdateAutoScalingGroupTypeSchema = Type.Object(
  {
    AutoScalingGroupName: Type.Intersect([
      XmlStringMaxLen255Schema,
      Type.Any({ description: 'The name of the Auto Scaling group.' }),
    ]),
    LaunchConfigurationName: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            "The name of the launch configuration. If you specify <code>LaunchConfigurationName</code> in your update request, you can't specify <code>LaunchTemplate</code> or <code>MixedInstancesPolicy</code>.",
        }),
      ]),
    ),
    LaunchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            "The launch template and version to use to specify the updates. If you specify <code>LaunchTemplate</code> in your update request, you can't specify <code>LaunchConfigurationName</code> or <code>MixedInstancesPolicy</code>.",
        }),
      ]),
    ),
    MixedInstancesPolicy: Type.Optional(
      Type.Intersect([
        MixedInstancesPolicySchema,
        Type.Any({
          description:
            'The mixed instances policy. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMinSizeSchema,
        Type.Any({ description: 'The minimum size of the Auto Scaling group.' }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        AutoScalingGroupMaxSizeSchema,
        Type.Any({
          description:
            '<p>The maximum size of the Auto Scaling group.</p> <note> <p>With a mixed instances policy that uses instance weighting, Amazon EC2 Auto Scaling may need to go above <code>MaxSize</code> to meet your capacity requirements. In this event, Amazon EC2 Auto Scaling will never go above <code>MaxSize</code> by more than your largest instance weight (weights that define how many units each instance contributes to the desired capacity of the group).</p> </note>',
        }),
      ]),
    ),
    DesiredCapacity: Type.Optional(
      Type.Intersect([
        AutoScalingGroupDesiredCapacitySchema,
        Type.Any({
          description:
            'The desired capacity is the initial capacity of the Auto Scaling group after this operation completes and the capacity it attempts to maintain. This number must be greater than or equal to the minimum size of the group and less than or equal to the maximum size of the group.',
        }),
      ]),
    ),
    DefaultCooldown: Type.Optional(
      Type.Intersect([
        CooldownSchema,
        Type.Any({
          description:
            '<p> <i>Only needed if you use simple scaling policies.</i> </p> <p>The amount of time, in seconds, between one scaling activity ending and another one starting due to simple scaling policies. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html">Scaling cooldowns for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'One or more Availability Zones for the group.' }),
      ]),
    ),
    HealthCheckType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen32Schema,
        Type.Any({
          description:
            '<p>A comma-separated value string of one or more health check types.</p> <p>The valid values are <code>EC2</code>, <code>ELB</code>, and <code>VPC_LATTICE</code>. <code>EC2</code> is the default health check and cannot be disabled. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/healthcheck.html">Health checks for Auto Scaling instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Only specify <code>EC2</code> if you must clear a value that was previously set.</p>',
        }),
      ]),
    ),
    HealthCheckGracePeriod: Type.Optional(
      Type.Intersect([
        HealthCheckGracePeriodSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health status of an EC2 instance that has come into service and marking it unhealthy due to a failed health check. This is useful if your instances do not immediately pass their health checks after they enter the <code>InService</code> state. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html">Set the health check grace period for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    PlacementGroup: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The name of an existing placement group into which to launch your instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>A <i>cluster</i> placement group is a logical grouping of instances within a single Availability Zone. You cannot specify multiple Availability Zones and a cluster placement group. </p> </note>',
        }),
      ]),
    ),
    VPCZoneIdentifier: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen2047Schema,
        Type.Any({
          description:
            'A comma-separated list of subnet IDs for a virtual private cloud (VPC). If you specify <code>VPCZoneIdentifier</code> with <code>AvailabilityZones</code>, the subnets that you specify must reside in those Availability Zones.',
        }),
      ]),
    ),
    TerminationPolicies: Type.Optional(
      Type.Intersect([
        TerminationPoliciesSchema,
        Type.Any({
          description:
            '<p>A policy or a list of policies that are used to select the instances to terminate. The policies are executed in the order that you list them. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Valid values: <code>Default</code> | <code>AllocationStrategy</code> | <code>ClosestToNextInstanceHour</code> | <code>NewestInstance</code> | <code>OldestInstance</code> | <code>OldestLaunchConfiguration</code> | <code>OldestLaunchTemplate</code> | <code>arn:aws:lambda:region:account-id:function:my-function:my-alias</code> </p>',
        }),
      ]),
    ),
    NewInstancesProtectedFromScaleIn: Type.Optional(
      Type.Intersect([
        InstanceProtectedSchema,
        Type.Any({
          description:
            'Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto Scaling when scaling in. For more information about preventing instances from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    ServiceLinkedRoleARN: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to call other Amazon Web Services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html">Service-linked roles</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    MaxInstanceLifetime: Type.Optional(
      Type.Intersect([
        MaxInstanceLifetimeSchema,
        Type.Any({
          description:
            'The maximum amount of time, in seconds, that an instance can be in service. The default is null. If specified, the value must be either 0 or a number equal to or greater than 86,400 seconds (1 day). To clear a previously set value, specify a new value of 0. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-max-instance-lifetime.html">Replacing Auto Scaling instances based on maximum instance lifetime</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    CapacityRebalance: Type.Optional(
      Type.Intersect([
        CapacityRebalanceEnabledSchema,
        Type.Any({
          description:
            'Enables or disables Capacity Rebalancing. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-capacity-rebalancing.html">Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        }),
      ]),
    ),
    Context: Type.Optional(Type.Intersect([ContextSchema, Type.Any({ description: 'Reserved.' })])),
    DesiredCapacityType: Type.Optional(
      Type.Intersect([
        XmlStringMaxLen255Schema,
        Type.Any({
          description:
            '<p>The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling supports <code>DesiredCapacityType</code> for attribute-based instance type selection only. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-instance-type-requirements.html">Creating an Auto Scaling group using attribute-based instance type selection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>By default, Amazon EC2 Auto Scaling specifies <code>units</code>, which translates into number of instances.</p> <p>Valid values: <code>units</code> | <code>vcpu</code> | <code>memory-mib</code> </p>',
        }),
      ]),
    ),
    DefaultInstanceWarmup: Type.Optional(
      Type.Intersect([
        DefaultInstanceWarmupSchema,
        Type.Any({
          description:
            '<p>The amount of time, in seconds, until a new instance is considered to have finished initializing and resource consumption to become stable after it enters the <code>InService</code> state. </p> <p>During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling also waits for the warm-up period before aggregating the metrics for new instances with existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in more reliable usage data. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html">Set the default instance warmup for an Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <important> <p>To manage various warm-up settings at the group level, we recommend that you set the default instance warmup, <i>even if it is set to 0 seconds</i>. To remove a value that you previously set, include the property but specify <code>-1</code> for the value. However, we strongly recommend keeping the default instance warmup enabled by specifying a value of <code>0</code> or other nominal value.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAutoScalingGroupType' },
)

export type UpdateAutoScalingGroupType = Static<typeof UpdateAutoScalingGroupTypeSchema>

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
