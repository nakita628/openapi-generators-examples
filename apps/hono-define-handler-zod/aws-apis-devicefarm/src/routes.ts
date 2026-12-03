import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AmazonResourceNameSchema = z
  .string()
  .regex(/^arn:.+/)
  .min(32)
  .max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const NameSchema = z.string().min(0).max(256)

export type Name = z.infer<typeof NameSchema>

export const MessageSchema = z.string().min(0).max(16384)

export type Message = z.infer<typeof MessageSchema>

export const DevicePoolTypeSchema = z.enum(['CURATED', 'PRIVATE'])

export type DevicePoolType = z.infer<typeof DevicePoolTypeSchema>

export const DeviceAttributeSchema = z.enum([
  'ARN',
  'PLATFORM',
  'FORM_FACTOR',
  'MANUFACTURER',
  'REMOTE_ACCESS_ENABLED',
  'REMOTE_DEBUG_ENABLED',
  'APPIUM_VERSION',
  'INSTANCE_ARN',
  'INSTANCE_LABELS',
  'FLEET_TYPE',
  'OS_VERSION',
  'MODEL',
  'AVAILABILITY',
])

export type DeviceAttribute = z.infer<typeof DeviceAttributeSchema>

export const RuleOperatorSchema = z.enum([
  'EQUALS',
  'LESS_THAN',
  'LESS_THAN_OR_EQUALS',
  'GREATER_THAN',
  'GREATER_THAN_OR_EQUALS',
  'IN',
  'NOT_IN',
  'CONTAINS',
])

export type RuleOperator = z.infer<typeof RuleOperatorSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const RuleSchema = z
  .object({
    attribute: z
      .intersection(
        DeviceAttributeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rule\'s stringified attribute. For example, specify the value as <code>"\\"abc\\""</code>.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>APPIUM_VERSION</dt> <dd> <p>The Appium version for the test.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model, such as Apple iPad Air 2 or Google Pixel.</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    operator: z
      .intersection(
        RuleOperatorSchema,
        z
          .any()
          .meta({
            description:
              "Specifies how Device Farm compares the rule's attribute to the value. For the operators that are supported by each attribute, see the attribute descriptions.",
          }),
      )
      .exactOptional(),
    value: z
      .intersection(StringSchema, z.any().meta({ description: "The rule's value." }))
      .exactOptional(),
  })
  .meta({ description: 'Represents a condition for a device pool.' })

export type Rule = z.infer<typeof RuleSchema>

export const RulesSchema = z.array(RuleSchema)

export type Rules = z.infer<typeof RulesSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DevicePoolSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: "The device pool's ARN." }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The device pool's name." }))
      .exactOptional(),
    description: z
      .intersection(MessageSchema, z.any().meta({ description: "The device pool's description." }))
      .exactOptional(),
    type: z
      .intersection(
        DevicePoolTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The device pool's type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    rules: z
      .intersection(
        RulesSchema,
        z.any().meta({ description: "Information about the device pool's rules." }),
      )
      .exactOptional(),
    maxDevices: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of device types.' })

export type DevicePool = z.infer<typeof DevicePoolSchema>

export const CreateDevicePoolResultSchema = z
  .object({
    devicePool: z
      .intersection(
        DevicePoolSchema,
        z.any().meta({ description: 'The newly created device pool.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a create device pool request.',
    examples: [{ devicePool: {} }],
  })

export type CreateDevicePoolResult = z.infer<typeof CreateDevicePoolResultSchema>

export const CreateDevicePoolRequestSchema = z
  .object({
    projectArn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The ARN of the project for the device pool.' }),
    ),
    name: z.intersection(NameSchema, z.any().meta({ description: "The device pool's name." })),
    description: z
      .intersection(MessageSchema, z.any().meta({ description: "The device pool's description." }))
      .exactOptional(),
    rules: z.intersection(RulesSchema, z.any().meta({ description: "The device pool's rules." })),
    maxDevices: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the create device pool operation.' })

export type CreateDevicePoolRequest = z.infer<typeof CreateDevicePoolRequestSchema>

export const ArgumentExceptionSchema = z.any()

export type ArgumentException = z.infer<typeof ArgumentExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ServiceAccountExceptionSchema = z.any()

export type ServiceAccountException = z.infer<typeof ServiceAccountExceptionSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const PackageIdsSchema = z.array(StringSchema)

export type PackageIds = z.infer<typeof PackageIdsSchema>

export const InstanceProfileSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
      )
      .exactOptional(),
    packageCleanup: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
          }),
      )
      .exactOptional(),
    excludeAppPackagesFromCleanup: z
      .intersection(
        PackageIdsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of strings containing the list of app packages that should not be cleaned up from the device after a test run completes.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    rebootAfterUse: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the instance profile.' }))
      .exactOptional(),
    description: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The description of the instance profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the instance profile.' })

export type InstanceProfile = z.infer<typeof InstanceProfileSchema>

export const CreateInstanceProfileResultSchema = z.object({
  instanceProfile: z
    .intersection(
      InstanceProfileSchema,
      z
        .any()
        .meta({ description: 'An object that contains information about your instance profile.' }),
    )
    .exactOptional(),
})

export type CreateInstanceProfileResult = z.infer<typeof CreateInstanceProfileResultSchema>

export const CreateInstanceProfileRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of your instance profile.' }),
  ),
  description: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'The description of your instance profile.' }),
    )
    .exactOptional(),
  packageCleanup: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
        }),
    )
    .exactOptional(),
  excludeAppPackagesFromCleanup: z
    .intersection(
      PackageIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
        }),
    )
    .exactOptional(),
  rebootAfterUse: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateInstanceProfileRequest = z.infer<typeof CreateInstanceProfileRequestSchema>

export const NetworkProfileTypeSchema = z.enum(['CURATED', 'PRIVATE'])

export type NetworkProfileType = z.infer<typeof NetworkProfileTypeSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const PercentIntegerSchema = z.int().min(0).max(100)

export type PercentInteger = z.infer<typeof PercentIntegerSchema>

export const NetworkProfileSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the network profile.' }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the network profile.' }))
      .exactOptional(),
    description: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The description of the network profile.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        NetworkProfileTypeSchema,
        z.any().meta({ description: 'The type of network profile. Valid values are listed here.' }),
      )
      .exactOptional(),
    uplinkBandwidthBits: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
          }),
      )
      .exactOptional(),
    downlinkBandwidthBits: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
          }),
      )
      .exactOptional(),
    uplinkDelayMs: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
          }),
      )
      .exactOptional(),
    downlinkDelayMs: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
          }),
      )
      .exactOptional(),
    uplinkJitterMs: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
          }),
      )
      .exactOptional(),
    downlinkJitterMs: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
          }),
      )
      .exactOptional(),
    uplinkLossPercent: z
      .intersection(
        PercentIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
          }),
      )
      .exactOptional(),
    downlinkLossPercent: z
      .intersection(
        PercentIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Proportion of received packets that fail to arrive from 0 to 100 percent.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An array of settings that describes characteristics of a network profile.',
  })

export type NetworkProfile = z.infer<typeof NetworkProfileSchema>

export const CreateNetworkProfileResultSchema = z.object({
  networkProfile: z
    .intersection(
      NetworkProfileSchema,
      z
        .any()
        .meta({
          description:
            'The network profile that is returned by the create network profile request.',
        }),
    )
    .exactOptional(),
})

export type CreateNetworkProfileResult = z.infer<typeof CreateNetworkProfileResultSchema>

export const CreateNetworkProfileRequestSchema = z.object({
  projectArn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to create a network profile.',
      }),
  ),
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name for the new network profile.' }),
  ),
  description: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'The description of the network profile.' }),
    )
    .exactOptional(),
  type: z
    .intersection(
      NetworkProfileTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of network profile to create. Valid values are listed here.',
        }),
    )
    .exactOptional(),
  uplinkBandwidthBits: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
    )
    .exactOptional(),
  downlinkBandwidthBits: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
    )
    .exactOptional(),
  uplinkDelayMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  downlinkDelayMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  uplinkJitterMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  downlinkJitterMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  uplinkLossPercent: z
    .intersection(
      PercentIntegerSchema,
      z
        .any()
        .meta({
          description:
            'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
        }),
    )
    .exactOptional(),
  downlinkLossPercent: z
    .intersection(
      PercentIntegerSchema,
      z
        .any()
        .meta({
          description: 'Proportion of received packets that fail to arrive from 0 to 100 percent.',
        }),
    )
    .exactOptional(),
})

export type CreateNetworkProfileRequest = z.infer<typeof CreateNetworkProfileRequestSchema>

export const JobTimeoutMinutesSchema = z.int()

export type JobTimeoutMinutes = z.infer<typeof JobTimeoutMinutesSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/^sg-[0-9a-fA-F]{8,}$/)
  .min(1)
  .max(4096)

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const VpcSecurityGroupIdsSchema = z.array(SecurityGroupIdSchema).min(1).max(5)

export type VpcSecurityGroupIds = z.infer<typeof VpcSecurityGroupIdsSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^subnet-[0-9a-fA-F]{8,}$/)
  .min(1)
  .max(4096)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const VpcSubnetIdsSchema = z.array(SubnetIdSchema).min(1).max(8)

export type VpcSubnetIds = z.infer<typeof VpcSubnetIdsSchema>

export const NonEmptyStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(4096)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const VpcConfigSchema = z
  .object({
    securityGroupIds: z.intersection(
      VpcSecurityGroupIdsSchema,
      z
        .any()
        .meta({ description: 'An array of one or more security groups IDs in your Amazon VPC.' }),
    ),
    subnetIds: z.intersection(
      VpcSubnetIdsSchema,
      z.any().meta({ description: 'An array of one or more subnet IDs in your Amazon VPC.' }),
    ),
    vpcId: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The ID of the Amazon VPC.' }),
    ),
  })
  .meta({
    description:
      "Contains the VPC configuration data necessary to interface with AWS Device Farm's services.",
  })

export type VpcConfig = z.infer<typeof VpcConfigSchema>

export const ProjectSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The project's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The project's name." }))
      .exactOptional(),
    defaultJobTimeoutMinutes: z
      .intersection(
        JobTimeoutMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The default number of minutes (at the project level) a test run executes before it times out. The default value is 150 minutes.',
          }),
      )
      .exactOptional(),
    created: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the project was created.' }))
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description: 'The VPC security groups and subnets that are attached to a project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents an operating-system neutral workspace for running and managing tests.',
  })

export type Project = z.infer<typeof ProjectSchema>

export const CreateProjectResultSchema = z
  .object({
    project: z
      .intersection(ProjectSchema, z.any().meta({ description: 'The newly created project.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a create project request.',
    examples: [
      {
        project: {
          name: 'MyProject',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
          created: '1472660939.152',
        },
      },
    ],
  })

export type CreateProjectResult = z.infer<typeof CreateProjectResultSchema>

export const CreateProjectRequestSchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: "The project's name." })),
    defaultJobTimeoutMinutes: z
      .intersection(
        JobTimeoutMinutesSchema,
        z
          .any()
          .meta({
            description:
              'Sets the execution timeout value (in minutes) for a project. All test runs in this project use the specified execution timeout value unless overridden when scheduling a run.',
          }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description: 'The VPC security groups and subnets that are attached to a project.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the create project operation.' })

export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>

export const TagOperationExceptionSchema = z.any()

export type TagOperationException = z.infer<typeof TagOperationExceptionSchema>

export const ExecutionStatusSchema = z.enum([
  'PENDING',
  'PENDING_CONCURRENCY',
  'PENDING_DEVICE',
  'PROCESSING',
  'SCHEDULING',
  'PREPARING',
  'RUNNING',
  'COMPLETED',
  'STOPPING',
])

export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>

export const ExecutionResultSchema = z.enum([
  'PENDING',
  'PASSED',
  'WARNED',
  'FAILED',
  'SKIPPED',
  'ERRORED',
  'STOPPED',
])

export type ExecutionResult = z.infer<typeof ExecutionResultSchema>

export const DeviceFormFactorSchema = z.enum(['PHONE', 'TABLET'])

export type DeviceFormFactor = z.infer<typeof DeviceFormFactorSchema>

export const DevicePlatformSchema = z.enum(['ANDROID', 'IOS'])

export type DevicePlatform = z.infer<typeof DevicePlatformSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const CPUSchema = z
  .object({
    frequency: z
      .intersection(StringSchema, z.any().meta({ description: "The CPU's frequency." }))
      .exactOptional(),
    architecture: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The CPU's architecture (for example, x86 or ARM)." }),
      )
      .exactOptional(),
    clock: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              "The clock speed of the device's CPU, expressed in hertz (Hz). For example, a 1.2 GHz CPU is expressed as 1200000000.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the amount of CPU that an app is using on a physical device. Does not represent system-wide CPU usage.',
  })

export type CPU = z.infer<typeof CPUSchema>

export const ResolutionSchema = z
  .object({
    width: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: "The screen resolution's width, expressed in pixels." }),
      )
      .exactOptional(),
    height: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: "The screen resolution's height, expressed in pixels." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the screen resolution of a device in height and width, expressed in pixels.',
  })

export type Resolution = z.infer<typeof ResolutionSchema>

export const InstanceLabelsSchema = z.array(StringSchema)

export type InstanceLabels = z.infer<typeof InstanceLabelsSchema>

export const InstanceStatusSchema = z.enum(['IN_USE', 'PREPARING', 'AVAILABLE', 'NOT_AVAILABLE'])

export type InstanceStatus = z.infer<typeof InstanceStatusSchema>

export const DeviceInstanceSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the device instance.' }),
      )
      .exactOptional(),
    deviceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the device.' }),
      )
      .exactOptional(),
    labels: z
      .intersection(
        InstanceLabelsSchema,
        z.any().meta({ description: 'An array of strings that describe the device instance.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        InstanceStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of the device instance. Valid values are listed here.',
          }),
      )
      .exactOptional(),
    udid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique device identifier for the device instance.' }),
      )
      .exactOptional(),
    instanceProfile: z
      .intersection(
        InstanceProfileSchema,
        z
          .any()
          .meta({ description: 'A object that contains information about the instance profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the device instance.' })

export type DeviceInstance = z.infer<typeof DeviceInstanceSchema>

export const DeviceInstancesSchema = z.array(DeviceInstanceSchema)

export type DeviceInstances = z.infer<typeof DeviceInstancesSchema>

export const DeviceAvailabilitySchema = z.enum([
  'TEMPORARY_NOT_AVAILABLE',
  'BUSY',
  'AVAILABLE',
  'HIGHLY_AVAILABLE',
])

export type DeviceAvailability = z.infer<typeof DeviceAvailabilitySchema>

export const DeviceSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The device's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The device's display name." }))
      .exactOptional(),
    manufacturer: z
      .intersection(StringSchema, z.any().meta({ description: "The device's manufacturer name." }))
      .exactOptional(),
    model: z
      .intersection(StringSchema, z.any().meta({ description: "The device's model name." }))
      .exactOptional(),
    modelId: z
      .intersection(StringSchema, z.any().meta({ description: "The device's model ID." }))
      .exactOptional(),
    formFactor: z
      .intersection(
        DeviceFormFactorSchema,
        z
          .any()
          .meta({
            description:
              "<p>The device's form factor.</p> <p>Allowed values include:</p> <ul> <li> <p>PHONE</p> </li> <li> <p>TABLET</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        DevicePlatformSchema,
        z
          .any()
          .meta({
            description:
              "<p>The device's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    os: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The device's operating system type." }),
      )
      .exactOptional(),
    cpu: z
      .intersection(CPUSchema, z.any().meta({ description: "Information about the device's CPU." }))
      .exactOptional(),
    resolution: z
      .intersection(
        ResolutionSchema,
        z.any().meta({ description: 'The resolution of the device.' }),
      )
      .exactOptional(),
    heapSize: z
      .intersection(
        LongSchema,
        z.any().meta({ description: "The device's heap size, expressed in bytes." }),
      )
      .exactOptional(),
    memory: z
      .intersection(
        LongSchema,
        z.any().meta({ description: "The device's total memory size, expressed in bytes." }),
      )
      .exactOptional(),
    image: z
      .intersection(StringSchema, z.any().meta({ description: "The device's image name." }))
      .exactOptional(),
    carrier: z
      .intersection(StringSchema, z.any().meta({ description: "The device's carrier." }))
      .exactOptional(),
    radio: z
      .intersection(StringSchema, z.any().meta({ description: "The device's radio." }))
      .exactOptional(),
    remoteAccessEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether remote access has been enabled for the specified device.',
          }),
      )
      .exactOptional(),
    remoteDebugEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>This flag is set to <code>true</code> if remote debugging is enabled for the device.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    fleetType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of fleet to which this device belongs. Possible values are PRIVATE and PUBLIC.',
          }),
      )
      .exactOptional(),
    fleetName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the fleet to which this device belongs.' }),
      )
      .exactOptional(),
    instances: z
      .intersection(
        DeviceInstancesSchema,
        z.any().meta({ description: 'The instances that belong to this device.' }),
      )
      .exactOptional(),
    availability: z
      .intersection(
        DeviceAvailabilitySchema,
        z
          .any()
          .meta({
            description:
              'Indicates how likely a device is available for a test run. Currently available in the <a>ListDevices</a> and GetDevice API methods.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a device type that an app is tested against.' })

export type Device = z.infer<typeof DeviceSchema>

export const HostAddressSchema = z.string().max(1024)

export type HostAddress = z.infer<typeof HostAddressSchema>

export const ClientIdSchema = z.string().min(0).max(64)

export type ClientId = z.infer<typeof ClientIdSchema>

export const BillingMethodSchema = z.enum(['METERED', 'UNMETERED'])

export type BillingMethod = z.infer<typeof BillingMethodSchema>

export const DeviceMinutesSchema = z
  .object({
    total: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'When specified, represents the total minutes used by the resource to run tests.',
          }),
      )
      .exactOptional(),
    metered: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'When specified, represents only the sum of metered minutes used by the resource to run tests.',
          }),
      )
      .exactOptional(),
    unmetered: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'When specified, represents only the sum of unmetered minutes used by the resource to run tests.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the total (metered or unmetered) minutes used by the resource to run tests. Contains the sum of minutes consumed by all children.',
  })

export type DeviceMinutes = z.infer<typeof DeviceMinutesSchema>

export const InteractionModeSchema = z.enum(['INTERACTIVE', 'NO_VIDEO', 'VIDEO_ONLY'])

export type InteractionMode = z.infer<typeof InteractionModeSchema>

export const SkipAppResignSchema = z.boolean()

export type SkipAppResign = z.infer<typeof SkipAppResignSchema>

export const RemoteAccessSessionSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the remote access session.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the remote access session.' }),
      )
      .exactOptional(),
    created: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the remote access session was created.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PENDING_CONCURRENCY.</p> </li> <li> <p>PENDING_DEVICE.</p> </li> <li> <p>PROCESSING.</p> </li> <li> <p>SCHEDULING.</p> </li> <li> <p>PREPARING.</p> </li> <li> <p>RUNNING.</p> </li> <li> <p>COMPLETED.</p> </li> <li> <p>STOPPING.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    result: z
      .intersection(
        ExecutionResultSchema,
        z
          .any()
          .meta({
            description:
              '<p>The result of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PASSED.</p> </li> <li> <p>WARNED.</p> </li> <li> <p>FAILED.</p> </li> <li> <p>SKIPPED.</p> </li> <li> <p>ERRORED.</p> </li> <li> <p>STOPPED.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'A message about the remote access session.' }),
      )
      .exactOptional(),
    started: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the remote access session was started.' }),
      )
      .exactOptional(),
    stopped: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time the remote access session was stopped.' }),
      )
      .exactOptional(),
    device: z
      .intersection(
        DeviceSchema,
        z
          .any()
          .meta({ description: 'The device (phone or tablet) used in the remote access session.' }),
      )
      .exactOptional(),
    instanceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the instance.' }),
      )
      .exactOptional(),
    remoteDebugEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>This flag is set to <code>true</code> if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    remoteRecordEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This flag is set to <code>true</code> if remote recording is enabled for the remote access session.',
          }),
      )
      .exactOptional(),
    remoteRecordAppArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The ARN for the app to be recorded in the remote access session.',
          }),
      )
      .exactOptional(),
    hostAddress: z
      .intersection(
        HostAddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>IP address of the EC2 host where you need to connect to remotely debug devices. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    clientId: z
      .intersection(
        ClientIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Unique identifier of your client for the remote access session. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    billingMethod: z
      .intersection(
        BillingMethodSchema,
        z
          .any()
          .meta({
            description:
              'The billing method of the remote access session. Possible values include <code>METERED</code> or <code>UNMETERED</code>. For more information about metered devices, see <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome-terminology">AWS Device Farm terminology</a>.',
          }),
      )
      .exactOptional(),
    deviceMinutes: z
      .intersection(
        DeviceMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes a device is used in a remote access session (including setup and teardown minutes).',
          }),
      )
      .exactOptional(),
    endpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The endpoint for the remote access sesssion.' }),
      )
      .exactOptional(),
    deviceUdid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Unique device identifier for the remote device. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    interactionMode: z
      .intersection(
        InteractionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    skipAppResign: z
      .intersection(
        SkipAppResignSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description: 'The VPC security groups and subnets that are attached to a project.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about the remote access session.' })

export type RemoteAccessSession = z.infer<typeof RemoteAccessSessionSchema>

export const CreateRemoteAccessSessionResultSchema = z
  .object({
    remoteAccessSession: z
      .intersection(
        RemoteAccessSessionSchema,
        z
          .any()
          .meta({
            description:
              'A container that describes the remote access session when the request to create a remote access session is sent.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the server response from a request to create a remote access session.',
    examples: [{ remoteAccessSession: {} }],
  })

export type CreateRemoteAccessSessionResult = z.infer<typeof CreateRemoteAccessSessionResultSchema>

export const SshPublicKeySchema = z.string().min(0).max(8192)

export type SshPublicKey = z.infer<typeof SshPublicKeySchema>

export const AmazonResourceNamesSchema = z.array(AmazonResourceNameSchema)

export type AmazonResourceNames = z.infer<typeof AmazonResourceNamesSchema>

export const CreateRemoteAccessSessionConfigurationSchema = z
  .object({
    billingMethod: z
      .intersection(
        BillingMethodSchema,
        z.any().meta({ description: 'The billing method for the remote access session.' }),
      )
      .exactOptional(),
    vpceConfigurationArns: z
      .intersection(
        AmazonResourceNamesSchema,
        z
          .any()
          .meta({ description: 'An array of ARNs included in the VPC endpoint configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Configuration settings for a remote access session, including billing method.',
  })

export type CreateRemoteAccessSessionConfiguration = z.infer<
  typeof CreateRemoteAccessSessionConfigurationSchema
>

export const CreateRemoteAccessSessionRequestSchema = z
  .object({
    projectArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the project for which you want to create a remote access session.',
        }),
    ),
    deviceArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the device for which you want to create a remote access session.',
        }),
    ),
    instanceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the device instance for which you want to create a remote access session.',
          }),
      )
      .exactOptional(),
    sshPublicKey: z
      .intersection(
        SshPublicKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>Ignored. The public key of the <code>ssh</code> key pair you want to use for connecting to remote devices in your remote debugging session. This key is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    remoteDebugEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set to <code>true</code> if you want to access devices remotely for debugging in your remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    remoteRecordEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>true</code> to enable remote recording for the remote access session.',
          }),
      )
      .exactOptional(),
    remoteRecordAppArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the app to be recorded in the remote access session.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the remote access session to create.' }),
      )
      .exactOptional(),
    clientId: z
      .intersection(
        ClientIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Unique identifier for the client. If you want access to multiple devices on the same client, you should pass the same <code>clientId</code> value in each call to <code>CreateRemoteAccessSession</code>. This identifier is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          }),
      )
      .exactOptional(),
    configuration: z
      .intersection(
        CreateRemoteAccessSessionConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration information for the remote access session request.',
          }),
      )
      .exactOptional(),
    interactionMode: z
      .intersection(
        InteractionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    skipAppResign: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information on how Device Farm modifies your uploads during tests, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates and submits a request to start a remote access session.' })

export type CreateRemoteAccessSessionRequest = z.infer<
  typeof CreateRemoteAccessSessionRequestSchema
>

export const DeviceFarmArnSchema = z
  .string()
  .regex(/^arn:aws:devicefarm:.+/)
  .min(32)
  .max(1011)

export type DeviceFarmArn = z.infer<typeof DeviceFarmArnSchema>

export const SecurityGroupIdsSchema = z.array(NonEmptyStringSchema).min(1).max(5)

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const SubnetIdsSchema = z.array(NonEmptyStringSchema).min(1).max(8)

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const TestGridVpcConfigSchema = z
  .object({
    securityGroupIds: z.intersection(
      SecurityGroupIdsSchema,
      z.any().meta({ description: 'A list of VPC security group IDs in your Amazon VPC.' }),
    ),
    subnetIds: z.intersection(
      SubnetIdsSchema,
      z.any().meta({ description: 'A list of VPC subnet IDs in your Amazon VPC.' }),
    ),
    vpcId: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The ID of the Amazon VPC.' }),
    ),
  })
  .meta({ description: 'The VPC security groups and subnets that are attached to a project.' })

export type TestGridVpcConfig = z.infer<typeof TestGridVpcConfigSchema>

export const TestGridProjectSchema = z
  .object({
    arn: z
      .intersection(DeviceFarmArnSchema, z.any().meta({ description: 'The ARN for the project.' }))
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A human-readable name for the project.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A human-readable description for the project.' }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        TestGridVpcConfigSchema,
        z
          .any()
          .meta({
            description: 'The VPC security groups and subnets that are attached to a project.',
          }),
      )
      .exactOptional(),
    created: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the project was created.' }))
      .exactOptional(),
  })
  .meta({
    description: 'A Selenium testing project. Projects are used to collect and collate sessions.',
  })

export type TestGridProject = z.infer<typeof TestGridProjectSchema>

export const CreateTestGridProjectResultSchema = z.object({
  testGridProject: z
    .intersection(
      TestGridProjectSchema,
      z.any().meta({ description: 'ARN of the Selenium testing project that was created.' }),
    )
    .exactOptional(),
})

export type CreateTestGridProjectResult = z.infer<typeof CreateTestGridProjectResultSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(64)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ResourceDescriptionSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(2048)

export type ResourceDescription = z.infer<typeof ResourceDescriptionSchema>

export const CreateTestGridProjectRequestSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'Human-readable name of the Selenium testing project.' }),
  ),
  description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Human-readable description of the project.' }),
    )
    .exactOptional(),
  vpcConfig: z
    .intersection(
      TestGridVpcConfigSchema,
      z
        .any()
        .meta({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
    )
    .exactOptional(),
})

export type CreateTestGridProjectRequest = z.infer<typeof CreateTestGridProjectRequestSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveString = z.infer<typeof SensitiveStringSchema>

export const CreateTestGridUrlResultSchema = z.object({
  url: z
    .intersection(
      SensitiveStringSchema,
      z
        .any()
        .meta({
          description:
            'A signed URL, expiring in <a>CreateTestGridUrlRequest$expiresInSeconds</a> seconds, to be passed to a <code>RemoteWebDriver</code>. ',
        }),
    )
    .exactOptional(),
  expires: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The number of seconds the URL from <a>CreateTestGridUrlResult$url</a> stays active.',
        }),
    )
    .exactOptional(),
})

export type CreateTestGridUrlResult = z.infer<typeof CreateTestGridUrlResultSchema>

export const TestGridUrlExpiresInSecondsInputSchema = z.int().min(60).max(86400)

export type TestGridUrlExpiresInSecondsInput = z.infer<
  typeof TestGridUrlExpiresInSecondsInputSchema
>

export const CreateTestGridUrlRequestSchema = z.object({
  projectArn: z.intersection(
    DeviceFarmArnSchema,
    z
      .any()
      .meta({
        description:
          'ARN (from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>) to associate with the short-term URL. ',
      }),
  ),
  expiresInSeconds: z.intersection(
    TestGridUrlExpiresInSecondsInputSchema,
    z.any().meta({ description: 'Lifetime, in seconds, of the URL.' }),
  ),
})

export type CreateTestGridUrlRequest = z.infer<typeof CreateTestGridUrlRequestSchema>

export const UploadTypeSchema = z.enum([
  'ANDROID_APP',
  'IOS_APP',
  'WEB_APP',
  'EXTERNAL_DATA',
  'APPIUM_JAVA_JUNIT_TEST_PACKAGE',
  'APPIUM_JAVA_TESTNG_TEST_PACKAGE',
  'APPIUM_PYTHON_TEST_PACKAGE',
  'APPIUM_NODE_TEST_PACKAGE',
  'APPIUM_RUBY_TEST_PACKAGE',
  'APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE',
  'APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE',
  'APPIUM_WEB_PYTHON_TEST_PACKAGE',
  'APPIUM_WEB_NODE_TEST_PACKAGE',
  'APPIUM_WEB_RUBY_TEST_PACKAGE',
  'CALABASH_TEST_PACKAGE',
  'INSTRUMENTATION_TEST_PACKAGE',
  'UIAUTOMATION_TEST_PACKAGE',
  'UIAUTOMATOR_TEST_PACKAGE',
  'XCTEST_TEST_PACKAGE',
  'XCTEST_UI_TEST_PACKAGE',
  'APPIUM_JAVA_JUNIT_TEST_SPEC',
  'APPIUM_JAVA_TESTNG_TEST_SPEC',
  'APPIUM_PYTHON_TEST_SPEC',
  'APPIUM_NODE_TEST_SPEC',
  'APPIUM_RUBY_TEST_SPEC',
  'APPIUM_WEB_JAVA_JUNIT_TEST_SPEC',
  'APPIUM_WEB_JAVA_TESTNG_TEST_SPEC',
  'APPIUM_WEB_PYTHON_TEST_SPEC',
  'APPIUM_WEB_NODE_TEST_SPEC',
  'APPIUM_WEB_RUBY_TEST_SPEC',
  'INSTRUMENTATION_TEST_SPEC',
  'XCTEST_UI_TEST_SPEC',
])

export type UploadType = z.infer<typeof UploadTypeSchema>

export const UploadStatusSchema = z.enum(['INITIALIZED', 'PROCESSING', 'SUCCEEDED', 'FAILED'])

export type UploadStatus = z.infer<typeof UploadStatusSchema>

export const SensitiveURLSchema = z.string().min(0).max(2048)

export type SensitiveURL = z.infer<typeof SensitiveURLSchema>

export const MetadataSchema = z.string().min(0).max(8192)

export type Metadata = z.infer<typeof MetadataSchema>

export const ContentTypeSchema = z.string().min(0).max(64)

export type ContentType = z.infer<typeof ContentTypeSchema>

export const UploadCategorySchema = z.enum(['CURATED', 'PRIVATE'])

export type UploadCategory = z.infer<typeof UploadCategorySchema>

export const UploadSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The upload's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The upload's file name." }))
      .exactOptional(),
    created: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the upload was created.' }))
      .exactOptional(),
    type: z
      .intersection(
        UploadTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The upload's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        UploadStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The upload's status.</p> <p>Must be one of the following values:</p> <ul> <li> <p>FAILED</p> </li> <li> <p>INITIALIZED</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SUCCEEDED</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    url: z
      .intersection(
        SensitiveURLSchema,
        z
          .any()
          .meta({
            description:
              'The presigned Amazon S3 URL that was used to store a file using a PUT request.',
          }),
      )
      .exactOptional(),
    metadata: z
      .intersection(
        MetadataSchema,
        z
          .any()
          .meta({
            description:
              "The upload's metadata. For example, for Android, this contains information that is parsed from the manifest and is displayed in the AWS Device Farm console after the associated app is uploaded.",
          }),
      )
      .exactOptional(),
    contentType: z
      .intersection(
        ContentTypeSchema,
        z
          .any()
          .meta({
            description:
              "The upload's content type (for example, <code>application/octet-stream</code>).",
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: "A message about the upload's result." }),
      )
      .exactOptional(),
    category: z
      .intersection(
        UploadCategorySchema,
        z
          .any()
          .meta({
            description:
              "<p>The upload's category. Allowed values include:</p> <ul> <li> <p>CURATED: An upload managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: An upload managed by the AWS Device Farm customer.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An app or a set of one or more tests to upload or that have been uploaded.',
  })

export type Upload = z.infer<typeof UploadSchema>

export const CreateUploadResultSchema = z
  .object({
    upload: z
      .intersection(UploadSchema, z.any().meta({ description: 'The newly created upload.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a create upload request.',
    examples: [
      {
        upload: {
          name: 'MyAppiumPythonUpload',
          type: 'APPIUM_PYTHON_TEST_PACKAGE',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:upload:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/b5340a65-3da7-4da6-a26e-12345EXAMPLE',
          created: '1472661404.186',
          status: 'INITIALIZED',
          url: 'https://prod-us-west-2-uploads.s3-us-west-2.amazonaws.com/arn%3Aaws%3Adevicefarm%3Aus-west-2%3A123456789101%3Aproject%3A5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE/uploads/arn%3Aaws%3Adevicefarm%3Aus-west-2%3A123456789101%3Aupload%3A5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/b5340a65-3da7-4da6-a26e-12345EXAMPLE/MyAppiumPythonUpload?AWSAccessKeyId=1234567891011EXAMPLE&Expires=1472747804&Signature=1234567891011EXAMPLE',
        },
      },
    ],
  })

export type CreateUploadResult = z.infer<typeof CreateUploadResultSchema>

export const CreateUploadRequestSchema = z
  .object({
    projectArn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The ARN of the project for the upload.' }),
    ),
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            "The upload's file name. The name should not contain any forward slashes (<code>/</code>). If you are uploading an iOS app, the file name must end with the <code>.ipa</code> extension. If you are uploading an Android app, the file name must end with the <code>.apk</code> extension. For all others, the file name must end with the <code>.zip</code> file extension.",
        }),
    ),
    type: z.intersection(
      UploadTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The upload's upload type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul> <p> If you call <code>CreateUpload</code> with <code>WEB_APP</code> specified, AWS Device Farm throws an <code>ArgumentException</code> error.</p>",
        }),
    ),
    contentType: z
      .intersection(
        ContentTypeSchema,
        z
          .any()
          .meta({
            description:
              "The upload's content type (for example, <code>application/octet-stream</code>).",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the create upload operation.' })

export type CreateUploadRequest = z.infer<typeof CreateUploadRequestSchema>

export const VPCEConfigurationNameSchema = z.string().min(0).max(1024)

export type VPCEConfigurationName = z.infer<typeof VPCEConfigurationNameSchema>

export const VPCEServiceNameSchema = z.string().min(0).max(2048)

export type VPCEServiceName = z.infer<typeof VPCEServiceNameSchema>

export const ServiceDnsNameSchema = z.string().min(0).max(2048)

export type ServiceDnsName = z.infer<typeof ServiceDnsNameSchema>

export const VPCEConfigurationDescriptionSchema = z.string().min(0).max(2048)

export type VPCEConfigurationDescription = z.infer<typeof VPCEConfigurationDescriptionSchema>

export const VPCEConfigurationSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the VPC endpoint configuration.',
          }),
      )
      .exactOptional(),
    vpceConfigurationName: z
      .intersection(
        VPCEConfigurationNameSchema,
        z
          .any()
          .meta({
            description:
              'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
          }),
      )
      .exactOptional(),
    vpceServiceName: z
      .intersection(
        VPCEServiceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
          }),
      )
      .exactOptional(),
    serviceDnsName: z
      .intersection(
        ServiceDnsNameSchema,
        z
          .any()
          .meta({
            description:
              'The DNS name that maps to the private IP address of the service you want to access.',
          }),
      )
      .exactOptional(),
    vpceConfigurationDescription: z
      .intersection(
        VPCEConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'An optional description that provides details about your VPC endpoint configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an Amazon Virtual Private Cloud (VPC) endpoint configuration.' })

export type VPCEConfiguration = z.infer<typeof VPCEConfigurationSchema>

export const CreateVPCEConfigurationResultSchema = z.object({
  vpceConfiguration: z
    .intersection(
      VPCEConfigurationSchema,
      z
        .any()
        .meta({
          description: 'An object that contains information about your VPC endpoint configuration.',
        }),
    )
    .exactOptional(),
})

export type CreateVPCEConfigurationResult = z.infer<typeof CreateVPCEConfigurationResultSchema>

export const CreateVPCEConfigurationRequestSchema = z.object({
  vpceConfigurationName: z.intersection(
    VPCEConfigurationNameSchema,
    z
      .any()
      .meta({
        description:
          'The friendly name you give to your VPC endpoint configuration, to manage your configurations more easily.',
      }),
  ),
  vpceServiceName: z.intersection(
    VPCEServiceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
      }),
  ),
  serviceDnsName: z.intersection(
    ServiceDnsNameSchema,
    z
      .any()
      .meta({
        description:
          'The DNS name of the service running in your VPC that you want Device Farm to test.',
      }),
  ),
  vpceConfigurationDescription: z
    .intersection(
      VPCEConfigurationDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'An optional description that provides details about your VPC endpoint configuration.',
        }),
    )
    .exactOptional(),
})

export type CreateVPCEConfigurationRequest = z.infer<typeof CreateVPCEConfigurationRequestSchema>

export const DeleteDevicePoolResultSchema = z
  .object({})
  .meta({ description: 'Represents the result of a delete device pool request.', examples: [{}] })

export type DeleteDevicePoolResult = z.infer<typeof DeleteDevicePoolResultSchema>

export const DeleteDevicePoolRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'Represents the Amazon Resource Name (ARN) of the Device Farm device pool to delete.',
        }),
    ),
  })
  .meta({ description: 'Represents a request to the delete device pool operation.' })

export type DeleteDevicePoolRequest = z.infer<typeof DeleteDevicePoolRequestSchema>

export const DeleteInstanceProfileResultSchema = z.object({})

export type DeleteInstanceProfileResult = z.infer<typeof DeleteInstanceProfileResultSchema>

export const DeleteInstanceProfileRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the instance profile you are requesting to delete.',
      }),
  ),
})

export type DeleteInstanceProfileRequest = z.infer<typeof DeleteInstanceProfileRequestSchema>

export const DeleteNetworkProfileResultSchema = z.object({})

export type DeleteNetworkProfileResult = z.infer<typeof DeleteNetworkProfileResultSchema>

export const DeleteNetworkProfileRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the network profile to delete.' }),
  ),
})

export type DeleteNetworkProfileRequest = z.infer<typeof DeleteNetworkProfileRequestSchema>

export const DeleteProjectResultSchema = z
  .object({})
  .meta({ description: 'Represents the result of a delete project request.', examples: [{}] })

export type DeleteProjectResult = z.infer<typeof DeleteProjectResultSchema>

export const DeleteProjectRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'Represents the Amazon Resource Name (ARN) of the Device Farm project to delete.',
        }),
    ),
  })
  .meta({ description: 'Represents a request to the delete project operation.' })

export type DeleteProjectRequest = z.infer<typeof DeleteProjectRequestSchema>

export const DeleteRemoteAccessSessionResultSchema = z
  .object({})
  .meta({
    description:
      'The response from the server when a request is made to delete the remote access session.',
    examples: [{}],
  })

export type DeleteRemoteAccessSessionResult = z.infer<typeof DeleteRemoteAccessSessionResultSchema>

export const DeleteRemoteAccessSessionRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the session for which you want to delete remote access.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to delete the specified remote access session.' })

export type DeleteRemoteAccessSessionRequest = z.infer<
  typeof DeleteRemoteAccessSessionRequestSchema
>

export const DeleteRunResultSchema = z
  .object({})
  .meta({ description: 'Represents the result of a delete run request.', examples: [{}] })

export type DeleteRunResult = z.infer<typeof DeleteRunResultSchema>

export const DeleteRunRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the run to delete.' }),
    ),
  })
  .meta({ description: 'Represents a request to the delete run operation.' })

export type DeleteRunRequest = z.infer<typeof DeleteRunRequestSchema>

export const DeleteTestGridProjectResultSchema = z.object({})

export type DeleteTestGridProjectResult = z.infer<typeof DeleteTestGridProjectResultSchema>

export const DeleteTestGridProjectRequestSchema = z.object({
  projectArn: z.intersection(
    DeviceFarmArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the project to delete, from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
      }),
  ),
})

export type DeleteTestGridProjectRequest = z.infer<typeof DeleteTestGridProjectRequestSchema>

export const CannotDeleteExceptionSchema = z.any()

export type CannotDeleteException = z.infer<typeof CannotDeleteExceptionSchema>

export const DeleteUploadResultSchema = z
  .object({})
  .meta({ description: 'Represents the result of a delete upload request.', examples: [{}] })

export type DeleteUploadResult = z.infer<typeof DeleteUploadResultSchema>

export const DeleteUploadRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'Represents the Amazon Resource Name (ARN) of the Device Farm upload to delete.',
        }),
    ),
  })
  .meta({ description: 'Represents a request to the delete upload operation.' })

export type DeleteUploadRequest = z.infer<typeof DeleteUploadRequestSchema>

export const DeleteVPCEConfigurationResultSchema = z.object({})

export type DeleteVPCEConfigurationResult = z.infer<typeof DeleteVPCEConfigurationResultSchema>

export const DeleteVPCEConfigurationRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to delete.',
      }),
  ),
})

export type DeleteVPCEConfigurationRequest = z.infer<typeof DeleteVPCEConfigurationRequestSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationException = z.infer<typeof InvalidOperationExceptionSchema>

export const AWSAccountNumberSchema = z.string().min(2).max(16)

export type AWSAccountNumber = z.infer<typeof AWSAccountNumberSchema>

export const PurchasedDevicesMapSchema = z.record(z.string(), IntegerSchema)

export type PurchasedDevicesMap = z.infer<typeof PurchasedDevicesMapSchema>

export const TrialMinutesSchema = z
  .object({
    total: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'The total number of free trial minutes that the account started with.',
          }),
      )
      .exactOptional(),
    remaining: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The number of free trial minutes remaining in the account.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents information about free trial device minutes for an AWS account.',
  })

export type TrialMinutes = z.infer<typeof TrialMinutesSchema>

export const MaxSlotMapSchema = z.record(z.string(), IntegerSchema)

export type MaxSlotMap = z.infer<typeof MaxSlotMapSchema>

export const AccountSettingsSchema = z
  .object({
    awsAccountNumber: z
      .intersection(
        AWSAccountNumberSchema,
        z
          .any()
          .meta({
            description:
              'The AWS account number specified in the <code>AccountSettings</code> container.',
          }),
      )
      .exactOptional(),
    unmeteredDevices: z
      .intersection(
        PurchasedDevicesMapSchema,
        z
          .any()
          .meta({
            description: 'Returns the unmetered devices you have purchased or want to purchase.',
          }),
      )
      .exactOptional(),
    unmeteredRemoteAccessDevices: z
      .intersection(
        PurchasedDevicesMapSchema,
        z
          .any()
          .meta({
            description:
              'Returns the unmetered remote access devices you have purchased or want to purchase.',
          }),
      )
      .exactOptional(),
    maxJobTimeoutMinutes: z
      .intersection(
        JobTimeoutMinutesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of minutes a test run executes before it times out.',
          }),
      )
      .exactOptional(),
    trialMinutes: z
      .intersection(
        TrialMinutesSchema,
        z
          .any()
          .meta({
            description: "Information about an AWS account's usage of free trial device minutes.",
          }),
      )
      .exactOptional(),
    maxSlots: z
      .intersection(
        MaxSlotMapSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of device slots that the AWS account can purchase. Each maximum is expressed as an <code>offering-id:number</code> pair, where the <code>offering-id</code> represents one of the IDs returned by the <code>ListOfferings</code> command.',
          }),
      )
      .exactOptional(),
    defaultJobTimeoutMinutes: z
      .intersection(
        JobTimeoutMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The default number of minutes (at the account level) a test run executes before it times out. The default value is 150 minutes.',
          }),
      )
      .exactOptional(),
    skipAppResign: z
      .intersection(
        SkipAppResignSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for account-level settings in AWS Device Farm.' })

export type AccountSettings = z.infer<typeof AccountSettingsSchema>

export const GetAccountSettingsResultSchema = z
  .object({
    accountSettings: z
      .intersection(AccountSettingsSchema, z.any().meta({ description: 'The account settings.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the account settings return values from the <code>GetAccountSettings</code> request.',
    examples: [
      {
        accountSettings: {
          awsAccountNumber: '123456789101',
          unmeteredDevices: { ANDROID: 1, IOS: 2 },
        },
      },
    ],
  })

export type GetAccountSettingsResult = z.infer<typeof GetAccountSettingsResultSchema>

export const GetAccountSettingsRequestSchema = z
  .object({})
  .meta({ description: 'Represents the request sent to retrieve the account settings.' })

export type GetAccountSettingsRequest = z.infer<typeof GetAccountSettingsRequestSchema>

export const GetDeviceResultSchema = z
  .object({
    device: z
      .intersection(
        DeviceSchema,
        z
          .any()
          .meta({ description: 'An object that contains information about the requested device.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a get device request.',
    examples: [
      {
        device: {
          name: 'LG G2 (Sprint)',
          arn: 'arn:aws:devicefarm:us-west-2::device:A0E6E6E1059E45918208DF75B2B7EF6C',
          cpu: { architecture: 'armeabi-v7a', clock: 2265.6, frequency: 'MHz' },
          formFactor: 'PHONE',
          heapSize: 256000000,
          image: '75B2B7EF6C12345EXAMPLE',
          manufacturer: 'LG',
          memory: 16000000000,
          model: 'G2 (Sprint)',
          os: '4.2.2',
          platform: 'ANDROID',
          resolution: { height: 1920, width: 1080 },
        },
      },
    ],
  })

export type GetDeviceResult = z.infer<typeof GetDeviceResultSchema>

export const GetDeviceRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The device type's ARN." }),
    ),
  })
  .meta({ description: 'Represents a request to the get device request.' })

export type GetDeviceRequest = z.infer<typeof GetDeviceRequestSchema>

export const GetDeviceInstanceResultSchema = z.object({
  deviceInstance: z
    .intersection(
      DeviceInstanceSchema,
      z
        .any()
        .meta({ description: 'An object that contains information about your device instance.' }),
    )
    .exactOptional(),
})

export type GetDeviceInstanceResult = z.infer<typeof GetDeviceInstanceResultSchema>

export const GetDeviceInstanceRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon Resource Name (ARN) of the instance you're requesting information about.",
      }),
  ),
})

export type GetDeviceInstanceRequest = z.infer<typeof GetDeviceInstanceRequestSchema>

export const GetDevicePoolResultSchema = z
  .object({
    devicePool: z
      .intersection(
        DevicePoolSchema,
        z
          .any()
          .meta({
            description: 'An object that contains information about the requested device pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a get device pool request.',
    examples: [{ devicePool: {} }],
  })

export type GetDevicePoolResult = z.infer<typeof GetDevicePoolResultSchema>

export const GetDevicePoolRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The device pool's ARN." }),
    ),
  })
  .meta({ description: 'Represents a request to the get device pool operation.' })

export type GetDevicePoolRequest = z.infer<typeof GetDevicePoolRequestSchema>

export const IncompatibilityMessageSchema = z
  .object({
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'A message about the incompatibility.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        DeviceAttributeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of incompatibility.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN</p> </li> <li> <p>FORM_FACTOR (for example, phone or tablet)</p> </li> <li> <p>MANUFACTURER</p> </li> <li> <p>PLATFORM (for example, Android or iOS)</p> </li> <li> <p>REMOTE_ACCESS_ENABLED</p> </li> <li> <p>APPIUM_VERSION</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about incompatibility.' })

export type IncompatibilityMessage = z.infer<typeof IncompatibilityMessageSchema>

export const IncompatibilityMessagesSchema = z.array(IncompatibilityMessageSchema)

export type IncompatibilityMessages = z.infer<typeof IncompatibilityMessagesSchema>

export const DevicePoolCompatibilityResultSchema = z
  .object({
    device: z
      .intersection(
        DeviceSchema,
        z.any().meta({ description: 'The device (phone or tablet) to return information about.' }),
      )
      .exactOptional(),
    compatible: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the result was compatible with the device pool.' }),
      )
      .exactOptional(),
    incompatibilityMessages: z
      .intersection(
        IncompatibilityMessagesSchema,
        z.any().meta({ description: 'Information about the compatibility.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a device pool compatibility result.' })

export type DevicePoolCompatibilityResult = z.infer<typeof DevicePoolCompatibilityResultSchema>

export const DevicePoolCompatibilityResultsSchema = z.array(DevicePoolCompatibilityResultSchema)

export type DevicePoolCompatibilityResults = z.infer<typeof DevicePoolCompatibilityResultsSchema>

export const GetDevicePoolCompatibilityResultSchema = z
  .object({
    compatibleDevices: z
      .intersection(
        DevicePoolCompatibilityResultsSchema,
        z.any().meta({ description: 'Information about compatible devices.' }),
      )
      .exactOptional(),
    incompatibleDevices: z
      .intersection(
        DevicePoolCompatibilityResultsSchema,
        z.any().meta({ description: 'Information about incompatible devices.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of describe device pool compatibility request.',
    examples: [{ compatibleDevices: [], incompatibleDevices: [] }],
  })

export type GetDevicePoolCompatibilityResult = z.infer<
  typeof GetDevicePoolCompatibilityResultSchema
>

export const TestTypeSchema = z.enum([
  'BUILTIN_FUZZ',
  'BUILTIN_EXPLORER',
  'WEB_PERFORMANCE_PROFILE',
  'APPIUM_JAVA_JUNIT',
  'APPIUM_JAVA_TESTNG',
  'APPIUM_PYTHON',
  'APPIUM_NODE',
  'APPIUM_RUBY',
  'APPIUM_WEB_JAVA_JUNIT',
  'APPIUM_WEB_JAVA_TESTNG',
  'APPIUM_WEB_PYTHON',
  'APPIUM_WEB_NODE',
  'APPIUM_WEB_RUBY',
  'CALABASH',
  'INSTRUMENTATION',
  'UIAUTOMATION',
  'UIAUTOMATOR',
  'XCTEST',
  'XCTEST_UI',
  'REMOTE_ACCESS_RECORD',
  'REMOTE_ACCESS_REPLAY',
])

export type TestType = z.infer<typeof TestTypeSchema>

export const FilterSchema = z.string().min(0).max(8192)

export type Filter = z.infer<typeof FilterSchema>

export const TestParametersSchema = z.record(z.string(), StringSchema)

export type TestParameters = z.infer<typeof TestParametersSchema>

export const ScheduleRunTestSchema = z
  .object({
    type: z.intersection(
      TestTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
        }),
    ),
    testPackageArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the uploaded test to be run.' }),
      )
      .exactOptional(),
    testSpecArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the YAML-formatted test specification.' }),
      )
      .exactOptional(),
    filter: z
      .intersection(FilterSchema, z.any().meta({ description: "The test's filter." }))
      .exactOptional(),
    parameters: z
      .intersection(
        TestParametersSchema,
        z
          .any()
          .meta({
            description:
              "<p>The test's parameters, such as test framework parameters and fixture settings. Parameters are represented by name-value pairs of strings.</p> <p>For all tests:</p> <ul> <li> <p> <code>app_performance_monitoring</code>: Performance monitoring is enabled by default. Set this parameter to false to disable it.</p> </li> </ul> <p>For Calabash tests:</p> <ul> <li> <p>profile: A cucumber profile (for example, <code>my_profile_name</code>).</p> </li> <li> <p>tags: You can limit execution to features or scenarios that have (or don't have) certain tags (for example, @smoke or @smoke,~@wip).</p> </li> </ul> <p>For Appium tests (all types):</p> <ul> <li> <p>appium_version: The Appium version. Currently supported values are 1.6.5 (and later), latest, and default.</p> <ul> <li> <p>latest runs the latest Appium version supported by Device Farm (1.9.1).</p> </li> <li> <p>For default, Device Farm selects a compatible version of Appium for the device. The current behavior is to run 1.7.2 on Android devices and iOS 9 and earlier and 1.7.2 for iOS 10 and later.</p> </li> <li> <p>This behavior is subject to change.</p> </li> </ul> </li> </ul> <p>For fuzz tests (Android only):</p> <ul> <li> <p>event_count: The number of events, between 1 and 10000, that the UI fuzz test should perform.</p> </li> <li> <p>throttle: The time, in ms, between 0 and 1000, that the UI fuzz test should wait between events.</p> </li> <li> <p>seed: A seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.</p> </li> </ul> <p>For Explorer tests:</p> <ul> <li> <p>username: A user name to use if the Explorer encounters a login form. If not supplied, no user name is inserted.</p> </li> <li> <p>password: A password to use if the Explorer encounters a login form. If not supplied, no password is inserted.</p> </li> </ul> <p>For Instrumentation:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul> <p>For XCTest and XCTestUI:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test class: <code>LoginTests</code> </p> </li> <li> <p>Running a multiple test classes: <code>LoginTests,SmokeTests</code> </p> </li> <li> <p>Running a single test: <code>LoginTests/testValid</code> </p> </li> <li> <p>Running multiple tests: <code>LoginTests/testValid,LoginTests/testInvalid</code> </p> </li> </ul> </li> </ul> <p>For UIAutomator:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents test settings. This data structure is passed in as the test parameter to ScheduleRun. For an example of the JSON request syntax, see <a>ScheduleRun</a>.',
  })

export type ScheduleRunTest = z.infer<typeof ScheduleRunTestSchema>

export const LocationSchema = z
  .object({
    latitude: z.intersection(DoubleSchema, z.any().meta({ description: 'The latitude.' })),
    longitude: z.intersection(DoubleSchema, z.any().meta({ description: 'The longitude.' })),
  })
  .meta({
    description:
      '<p>Represents a latitude and longitude pair, expressed in geographic coordinate system degrees (for example, 47.6204, -122.3491).</p> <p>Elevation is currently not supported.</p>',
  })

export type Location = z.infer<typeof LocationSchema>

export const IosPathsSchema = z.array(StringSchema)

export type IosPaths = z.infer<typeof IosPathsSchema>

export const AndroidPathsSchema = z.array(StringSchema)

export type AndroidPaths = z.infer<typeof AndroidPathsSchema>

export const DeviceHostPathsSchema = z.array(StringSchema)

export type DeviceHostPaths = z.infer<typeof DeviceHostPathsSchema>

export const CustomerArtifactPathsSchema = z
  .object({
    iosPaths: z
      .intersection(
        IosPathsSchema,
        z
          .any()
          .meta({
            description:
              "Comma-separated list of paths on the iOS device where the artifacts generated by the customer's tests are pulled from.",
          }),
      )
      .exactOptional(),
    androidPaths: z
      .intersection(
        AndroidPathsSchema,
        z
          .any()
          .meta({
            description:
              "Comma-separated list of paths on the Android device where the artifacts generated by the customer's tests are pulled from.",
          }),
      )
      .exactOptional(),
    deviceHostPaths: z
      .intersection(
        DeviceHostPathsSchema,
        z
          .any()
          .meta({
            description:
              "Comma-separated list of paths in the test execution environment where the artifacts generated by the customer's tests are pulled from.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A JSON object that specifies the paths where the artifacts generated by the customer's tests, on the device or in the test environment, are pulled from.</p> <p>Specify <code>deviceHostPaths</code> and optionally specify either <code>iosPaths</code> or <code>androidPaths</code>.</p> <p>For web app tests, you can specify both <code>iosPaths</code> and <code>androidPaths</code>.</p>",
  })

export type CustomerArtifactPaths = z.infer<typeof CustomerArtifactPathsSchema>

export const RadiosSchema = z
  .object({
    wifi: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'True if Wi-Fi is enabled at the beginning of the test. Otherwise, false.',
          }),
      )
      .exactOptional(),
    bluetooth: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if Bluetooth is enabled at the beginning of the test. Otherwise, false.',
          }),
      )
      .exactOptional(),
    nfc: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'True if NFC is enabled at the beginning of the test. Otherwise, false.',
          }),
      )
      .exactOptional(),
    gps: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'True if GPS is enabled at the beginning of the test. Otherwise, false.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the set of radios and their states on a device. Examples of radios include Wi-Fi, GPS, Bluetooth, and NFC.',
  })

export type Radios = z.infer<typeof RadiosSchema>

export const ScheduleRunConfigurationSchema = z
  .object({
    extraDataPackageArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The ARN of the extra data for the run. The extra data is a .zip file that AWS Device Farm extracts to external data for Android or the app's sandbox for iOS.",
          }),
      )
      .exactOptional(),
    networkProfileArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'Reserved for internal use.' }),
      )
      .exactOptional(),
    locale: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Information about the locale that is used for the run.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationSchema,
        z.any().meta({ description: 'Information about the location that is used for the run.' }),
      )
      .exactOptional(),
    vpceConfigurationArns: z
      .intersection(
        AmazonResourceNamesSchema,
        z.any().meta({ description: 'An array of ARNs for your VPC endpoint configurations.' }),
      )
      .exactOptional(),
    customerArtifactPaths: z
      .intersection(
        CustomerArtifactPathsSchema,
        z
          .any()
          .meta({
            description:
              'Input <code>CustomerArtifactPaths</code> object for the scheduled run configuration.',
          }),
      )
      .exactOptional(),
    radios: z
      .intersection(
        RadiosSchema,
        z.any().meta({ description: 'Information about the radio states for the run.' }),
      )
      .exactOptional(),
    auxiliaryApps: z
      .intersection(
        AmazonResourceNamesSchema,
        z
          .any()
          .meta({
            description: 'A list of upload ARNs for app packages to be installed with your app.',
          }),
      )
      .exactOptional(),
    billingMethod: z
      .intersection(
        BillingMethodSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have purchased unmetered device slots, you must set this parameter to <code>unmetered</code> to make use of them. Otherwise, your run counts against your metered time.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the settings for a run. Includes things like location, radio states, auxiliary apps, and network profiles.',
  })

export type ScheduleRunConfiguration = z.infer<typeof ScheduleRunConfigurationSchema>

export const GetDevicePoolCompatibilityRequestSchema = z
  .object({
    devicePoolArn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The device pool's ARN." }),
    ),
    appArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the app that is associated with the specified device pool.',
          }),
      )
      .exactOptional(),
    testType: z
      .intersection(
        TestTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The test type for the specified device pool.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ.</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_PYTHON.</p> </li> <li> <p>APPIUM_NODE.</p> </li> <li> <p>APPIUM_RUBY.</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_WEB_PYTHON.</p> </li> <li> <p>APPIUM_WEB_NODE.</p> </li> <li> <p>APPIUM_WEB_RUBY.</p> </li> <li> <p>CALABASH.</p> </li> <li> <p>INSTRUMENTATION.</p> </li> <li> <p>UIAUTOMATION.</p> </li> <li> <p>UIAUTOMATOR.</p> </li> <li> <p>XCTEST.</p> </li> <li> <p>XCTEST_UI.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    test: z
      .intersection(
        ScheduleRunTestSchema,
        z
          .any()
          .meta({
            description: 'Information about the uploaded test to be run against the device pool.',
          }),
      )
      .exactOptional(),
    configuration: z
      .intersection(
        ScheduleRunConfigurationSchema,
        z
          .any()
          .meta({
            description: 'An object that contains information about the settings for a run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the get device pool compatibility operation.' })

export type GetDevicePoolCompatibilityRequest = z.infer<
  typeof GetDevicePoolCompatibilityRequestSchema
>

export const GetInstanceProfileResultSchema = z.object({
  instanceProfile: z
    .intersection(
      InstanceProfileSchema,
      z
        .any()
        .meta({ description: 'An object that contains information about an instance profile.' }),
    )
    .exactOptional(),
})

export type GetInstanceProfileResult = z.infer<typeof GetInstanceProfileResultSchema>

export const GetInstanceProfileRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of an instance profile.' }),
  ),
})

export type GetInstanceProfileRequest = z.infer<typeof GetInstanceProfileRequestSchema>

export const CountersSchema = z
  .object({
    total: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The total number of entities.' }))
      .exactOptional(),
    passed: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of passed entities.' }))
      .exactOptional(),
    failed: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of failed entities.' }))
      .exactOptional(),
    warned: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of warned entities.' }))
      .exactOptional(),
    errored: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of errored entities.' }))
      .exactOptional(),
    stopped: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of stopped entities.' }))
      .exactOptional(),
    skipped: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The number of skipped entities.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents entity counters.' })

export type Counters = z.infer<typeof CountersSchema>

export const VideoCaptureSchema = z.boolean()

export type VideoCapture = z.infer<typeof VideoCaptureSchema>

export const JobSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The job's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The job's name." }))
      .exactOptional(),
    type: z
      .intersection(
        TestTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The job's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    created: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the job was created.' }))
      .exactOptional(),
    status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The job's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    result: z
      .intersection(
        ExecutionResultSchema,
        z
          .any()
          .meta({
            description:
              "<p>The job's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    started: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The job's start time." }))
      .exactOptional(),
    stopped: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The job's stop time." }))
      .exactOptional(),
    counters: z
      .intersection(CountersSchema, z.any().meta({ description: "The job's result counters." }))
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: "A message about the job's result." }),
      )
      .exactOptional(),
    device: z
      .intersection(DeviceSchema, z.any().meta({ description: 'The device (phone or tablet).' }))
      .exactOptional(),
    instanceArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the instance.' }),
      )
      .exactOptional(),
    deviceMinutes: z
      .intersection(
        DeviceMinutesSchema,
        z
          .any()
          .meta({
            description: 'Represents the total (metered or unmetered) minutes used by the job.',
          }),
      )
      .exactOptional(),
    videoEndpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The endpoint for streaming device video.' }),
      )
      .exactOptional(),
    videoCapture: z
      .intersection(
        VideoCaptureSchema,
        z
          .any()
          .meta({
            description:
              'This value is set to true if video capture is enabled. Otherwise, it is set to false.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a device.' })

export type Job = z.infer<typeof JobSchema>

export const GetJobResultSchema = z
  .object({
    job: z
      .intersection(
        JobSchema,
        z
          .any()
          .meta({ description: 'An object that contains information about the requested job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a get job request.', examples: [{ job: {} }] })

export type GetJobResult = z.infer<typeof GetJobResultSchema>

export const GetJobRequestSchema = z
  .object({
    arn: z.intersection(AmazonResourceNameSchema, z.any().meta({ description: "The job's ARN." })),
  })
  .meta({ description: 'Represents a request to the get job operation.' })

export type GetJobRequest = z.infer<typeof GetJobRequestSchema>

export const GetNetworkProfileResultSchema = z.object({
  networkProfile: z
    .intersection(NetworkProfileSchema, z.any().meta({ description: 'The network profile.' }))
    .exactOptional(),
})

export type GetNetworkProfileResult = z.infer<typeof GetNetworkProfileResultSchema>

export const GetNetworkProfileRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The ARN of the network profile to return information about.' }),
  ),
})

export type GetNetworkProfileRequest = z.infer<typeof GetNetworkProfileRequestSchema>

export const OfferingTransactionTypeSchema = z.enum(['PURCHASE', 'RENEW', 'SYSTEM'])

export type OfferingTransactionType = z.infer<typeof OfferingTransactionTypeSchema>

export const OfferingIdentifierSchema = z.string().min(32)

export type OfferingIdentifier = z.infer<typeof OfferingIdentifierSchema>

export const OfferingTypeSchema = z.literal('RECURRING')

export type OfferingType = z.infer<typeof OfferingTypeSchema>

export const CurrencyCodeSchema = z.literal('USD')

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const MonetaryAmountSchema = z
  .object({
    amount: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The numerical amount of an offering or transaction.' }),
      )
      .exactOptional(),
    currencyCode: z
      .intersection(
        CurrencyCodeSchema,
        z
          .any()
          .meta({
            description:
              'The currency code of a monetary amount. For example, <code>USD</code> means U.S. dollars.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A number that represents the monetary amount for an offering or transaction.',
  })

export type MonetaryAmount = z.infer<typeof MonetaryAmountSchema>

export const RecurringChargeFrequencySchema = z.literal('MONTHLY')

export type RecurringChargeFrequency = z.infer<typeof RecurringChargeFrequencySchema>

export const RecurringChargeSchema = z
  .object({
    cost: z
      .intersection(
        MonetaryAmountSchema,
        z.any().meta({ description: 'The cost of the recurring charge.' }),
      )
      .exactOptional(),
    frequency: z
      .intersection(
        RecurringChargeFrequencySchema,
        z.any().meta({ description: 'The frequency in which charges recur.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies whether charges for devices are recurring.' })

export type RecurringCharge = z.infer<typeof RecurringChargeSchema>

export const RecurringChargesSchema = z.array(RecurringChargeSchema)

export type RecurringCharges = z.infer<typeof RecurringChargesSchema>

export const OfferingSchema = z
  .object({
    id: z
      .intersection(
        OfferingIdentifierSchema,
        z.any().meta({ description: 'The ID that corresponds to a device offering.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'A string that describes the offering.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        OfferingTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of offering (for example, <code>RECURRING</code>) for a device.',
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        DevicePlatformSchema,
        z
          .any()
          .meta({
            description:
              'The platform of the device (for example, <code>ANDROID</code> or <code>IOS</code>).',
          }),
      )
      .exactOptional(),
    recurringCharges: z
      .intersection(
        RecurringChargesSchema,
        z
          .any()
          .meta({ description: 'Specifies whether there are recurring charges for the offering.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of a device offering.' })

export type Offering = z.infer<typeof OfferingSchema>

export const OfferingStatusSchema = z
  .object({
    type: z
      .intersection(
        OfferingTransactionTypeSchema,
        z.any().meta({ description: 'The type specified for the offering status.' }),
      )
      .exactOptional(),
    offering: z
      .intersection(
        OfferingSchema,
        z.any().meta({ description: 'Represents the metadata of an offering status.' }),
      )
      .exactOptional(),
    quantity: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of available devices in the offering.' }),
      )
      .exactOptional(),
    effectiveOn: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which the offering is effective.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the offering.' })

export type OfferingStatus = z.infer<typeof OfferingStatusSchema>

export const OfferingStatusMapSchema = z.record(z.string(), OfferingStatusSchema)

export type OfferingStatusMap = z.infer<typeof OfferingStatusMapSchema>

export const PaginationTokenSchema = z.string().min(4).max(1024)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const GetOfferingStatusResultSchema = z
  .object({
    current: z
      .intersection(
        OfferingStatusMapSchema,
        z
          .any()
          .meta({
            description: 'When specified, gets the offering status for the current period.',
          }),
      )
      .exactOptional(),
    nextPeriod: z
      .intersection(
        OfferingStatusMapSchema,
        z
          .any()
          .meta({ description: 'When specified, gets the offering status for the next period.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Returns the status result for a device offering.',
    examples: [
      {
        current: {
          'D68B3C05-1BA6-4360-BC69-12345EXAMPLE': {
            offering: {
              type: 'RECURRING',
              description: 'Android Remote Access Unmetered Device Slot',
              id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
              platform: 'ANDROID',
            },
            quantity: 1,
          },
        },
        nextPeriod: {
          'D68B3C05-1BA6-4360-BC69-12345EXAMPLE': {
            effectiveOn: '1472688000',
            offering: {
              type: 'RECURRING',
              description: 'Android Remote Access Unmetered Device Slot',
              id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
              platform: 'ANDROID',
            },
            quantity: 1,
          },
        },
      },
    ],
  })

export type GetOfferingStatusResult = z.infer<typeof GetOfferingStatusResultSchema>

export const GetOfferingStatusRequestSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the request to retrieve the offering status for the specified customer or account.',
  })

export type GetOfferingStatusRequest = z.infer<typeof GetOfferingStatusRequestSchema>

export const NotEligibleExceptionSchema = z.any()

export type NotEligibleException = z.infer<typeof NotEligibleExceptionSchema>

export const GetProjectResultSchema = z
  .object({
    project: z
      .intersection(
        ProjectSchema,
        z.any().meta({ description: 'The project to get information about.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a get project request.',
    examples: [
      {
        project: {
          name: 'My Project',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
          created: '1472660939.152',
        },
      },
    ],
  })

export type GetProjectResult = z.infer<typeof GetProjectResultSchema>

export const GetProjectRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The project's ARN." }),
    ),
  })
  .meta({ description: 'Represents a request to the get project operation.' })

export type GetProjectRequest = z.infer<typeof GetProjectRequestSchema>

export const GetRemoteAccessSessionResultSchema = z
  .object({
    remoteAccessSession: z
      .intersection(
        RemoteAccessSessionSchema,
        z
          .any()
          .meta({
            description:
              'A container that lists detailed information about the remote access session.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server that lists detailed information about the remote access session.',
    examples: [{ remoteAccessSession: {} }],
  })

export type GetRemoteAccessSessionResult = z.infer<typeof GetRemoteAccessSessionResultSchema>

export const GetRemoteAccessSessionRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the remote access session about which you want to get session information.',
        }),
    ),
  })
  .meta({
    description:
      'Represents the request to get information about the specified remote access session.',
  })

export type GetRemoteAccessSessionRequest = z.infer<typeof GetRemoteAccessSessionRequestSchema>

export const ExecutionResultCodeSchema = z.enum(['PARSING_FAILED', 'VPC_ENDPOINT_SETUP_FAILED'])

export type ExecutionResultCode = z.infer<typeof ExecutionResultCodeSchema>

export const DeviceFilterAttributeSchema = z.enum([
  'ARN',
  'PLATFORM',
  'OS_VERSION',
  'MODEL',
  'AVAILABILITY',
  'FORM_FACTOR',
  'MANUFACTURER',
  'REMOTE_ACCESS_ENABLED',
  'REMOTE_DEBUG_ENABLED',
  'INSTANCE_ARN',
  'INSTANCE_LABELS',
  'FLEET_TYPE',
])

export type DeviceFilterAttribute = z.infer<typeof DeviceFilterAttributeSchema>

export const DeviceFilterValuesSchema = z.array(StringSchema)

export type DeviceFilterValues = z.infer<typeof DeviceFilterValuesSchema>

export const DeviceFilterSchema = z
  .object({
    attribute: z.intersection(
      DeviceFilterAttributeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model (for example, iPad 5th Gen).</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> </dl>',
        }),
    ),
    operator: z.intersection(
      RuleOperatorSchema,
      z
        .any()
        .meta({
          description:
            "Specifies how Device Farm compares the filter's attribute to the value. See the attribute descriptions.",
        }),
    ),
    values: z.intersection(
      DeviceFilterValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of one or more filter values used in a device filter.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Represents a device filter used to select a set of devices to be included in a test run. This data structure is passed in as the <code>deviceSelectionConfiguration</code> parameter to <code>ScheduleRun</code>. For an example of the JSON request syntax, see <a>ScheduleRun</a>.</p> <p>It is also passed in as the <code>filters</code> parameter to <code>ListDevices</code>. For an example of the JSON request syntax, see <a>ListDevices</a>.</p>',
  })

export type DeviceFilter = z.infer<typeof DeviceFilterSchema>

export const DeviceFiltersSchema = z.array(DeviceFilterSchema)

export type DeviceFilters = z.infer<typeof DeviceFiltersSchema>

export const DeviceSelectionResultSchema = z
  .object({
    filters: z
      .intersection(
        DeviceFiltersSchema,
        z.any().meta({ description: 'The filters in a device selection result.' }),
      )
      .exactOptional(),
    matchedDevicesCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of devices that matched the device filter selection criteria.',
          }),
      )
      .exactOptional(),
    maxDevices: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of devices to be selected by a device filter and included in a test run.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the run results requested by the device selection configuration and how many devices were returned. For an example of the JSON response syntax, see <a>ScheduleRun</a>.',
  })

export type DeviceSelectionResult = z.infer<typeof DeviceSelectionResultSchema>

export const RunSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The run's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The run's name." }))
      .exactOptional(),
    type: z
      .intersection(
        TestTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The run's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        DevicePlatformSchema,
        z
          .any()
          .meta({
            description:
              "<p>The run's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    created: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the run was created.' }))
      .exactOptional(),
    status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The run's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    result: z
      .intersection(
        ExecutionResultSchema,
        z
          .any()
          .meta({
            description:
              "<p>The run's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    started: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The run's start time." }))
      .exactOptional(),
    stopped: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The run's stop time." }))
      .exactOptional(),
    counters: z
      .intersection(CountersSchema, z.any().meta({ description: "The run's result counters." }))
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: "A message about the run's result." }),
      )
      .exactOptional(),
    totalJobs: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of jobs for the run.' }),
      )
      .exactOptional(),
    completedJobs: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of completed jobs.' }),
      )
      .exactOptional(),
    billingMethod: z
      .intersection(
        BillingMethodSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have unmetered device slots, you must set this to <code>unmetered</code> to use them. Otherwise, the run is counted toward metered device minutes.</p> </note>',
          }),
      )
      .exactOptional(),
    deviceMinutes: z
      .intersection(
        DeviceMinutesSchema,
        z
          .any()
          .meta({
            description:
              'Represents the total (metered or unmetered) minutes used by the test run.',
          }),
      )
      .exactOptional(),
    networkProfile: z
      .intersection(
        NetworkProfileSchema,
        z.any().meta({ description: 'The network profile being used for a test run.' }),
      )
      .exactOptional(),
    parsingResultUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Read-only URL for an object in an S3 bucket where you can get the parsing results of the test package. If the test package doesn't parse, the reason why it doesn't parse appears in the file that this URL points to.",
          }),
      )
      .exactOptional(),
    resultCode: z
      .intersection(
        ExecutionResultCodeSchema,
        z
          .any()
          .meta({
            description:
              'Supporting field for the result field. Set only if <code>result</code> is <code>SKIPPED</code>. <code>PARSING_FAILED</code> if the result is skipped because of test package parsing failure.',
          }),
      )
      .exactOptional(),
    seed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'For fuzz tests, this is a seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.',
          }),
      )
      .exactOptional(),
    appUpload: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'An app to upload or that has been uploaded.' }),
      )
      .exactOptional(),
    eventCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'For fuzz tests, this is the number of events, between 1 and 10000, that the UI fuzz test should perform.',
          }),
      )
      .exactOptional(),
    jobTimeoutMinutes: z
      .intersection(
        JobTimeoutMinutesSchema,
        z
          .any()
          .meta({ description: 'The number of minutes the job executes before it times out.' }),
      )
      .exactOptional(),
    devicePoolArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the device pool for the run.' }),
      )
      .exactOptional(),
    locale: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Information about the locale that is used for the run.' }),
      )
      .exactOptional(),
    radios: z
      .intersection(
        RadiosSchema,
        z.any().meta({ description: 'Information about the radio states for the run.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationSchema,
        z.any().meta({ description: 'Information about the location that is used for the run.' }),
      )
      .exactOptional(),
    customerArtifactPaths: z
      .intersection(
        CustomerArtifactPathsSchema,
        z
          .any()
          .meta({
            description: 'Output <code>CustomerArtifactPaths</code> object for the test run.',
          }),
      )
      .exactOptional(),
    webUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Device Farm console URL for the recording of the run.' }),
      )
      .exactOptional(),
    skipAppResign: z
      .intersection(
        SkipAppResignSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          }),
      )
      .exactOptional(),
    testSpecArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({ description: 'The ARN of the YAML-formatted test specification for the run.' }),
      )
      .exactOptional(),
    deviceSelectionResult: z
      .intersection(
        DeviceSelectionResultSchema,
        z
          .any()
          .meta({
            description:
              'The results of a device filter used to select the devices for a test run.',
          }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description: 'The VPC security groups and subnets that are attached to a project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a test run on a set of devices with a given app package, test parameters, and so on.',
  })

export type Run = z.infer<typeof RunSchema>

export const GetRunResultSchema = z
  .object({
    run: z
      .intersection(RunSchema, z.any().meta({ description: 'The run to get results from.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a get run request.',
    examples: [
      {
        run: {
          name: 'My Test Run',
          type: 'BUILTIN_EXPLORER',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:run:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/0fcac17b-6122-44d7-ae5a-12345EXAMPLE',
          billingMethod: 'METERED',
          completedJobs: 0,
          counters: {
            errored: 0,
            failed: 0,
            passed: 0,
            skipped: 0,
            stopped: 0,
            total: 0,
            warned: 0,
          },
          created: '1472667509.852',
          deviceMinutes: { metered: 0, total: 0, unmetered: 0 },
          platform: 'ANDROID',
          result: 'PENDING',
          status: 'RUNNING',
          totalJobs: 3,
        },
      },
    ],
  })

export type GetRunResult = z.infer<typeof GetRunResultSchema>

export const GetRunRequestSchema = z
  .object({
    arn: z.intersection(AmazonResourceNameSchema, z.any().meta({ description: "The run's ARN." })),
  })
  .meta({ description: 'Represents a request to the get run operation.' })

export type GetRunRequest = z.infer<typeof GetRunRequestSchema>

export const SuiteSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The suite's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The suite's name." }))
      .exactOptional(),
    type: z
      .intersection(
        TestTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The suite's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER </p> <note> <p>Only available for Android; an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    created: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the suite was created.' }))
      .exactOptional(),
    status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The suite's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    result: z
      .intersection(
        ExecutionResultSchema,
        z
          .any()
          .meta({
            description:
              "<p>The suite's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    started: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The suite's start time." }))
      .exactOptional(),
    stopped: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The suite's stop time." }))
      .exactOptional(),
    counters: z
      .intersection(CountersSchema, z.any().meta({ description: "The suite's result counters." }))
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: "A message about the suite's result." }),
      )
      .exactOptional(),
    deviceMinutes: z
      .intersection(
        DeviceMinutesSchema,
        z
          .any()
          .meta({
            description:
              'Represents the total (metered or unmetered) minutes used by the test suite.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of one or more tests.' })

export type Suite = z.infer<typeof SuiteSchema>

export const GetSuiteResultSchema = z
  .object({
    suite: z
      .intersection(
        SuiteSchema,
        z.any().meta({ description: 'A collection of one or more tests.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a get suite request.', examples: [{ suite: {} }] })

export type GetSuiteResult = z.infer<typeof GetSuiteResultSchema>

export const GetSuiteRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The suite's ARN." }),
    ),
  })
  .meta({ description: 'Represents a request to the get suite operation.' })

export type GetSuiteRequest = z.infer<typeof GetSuiteRequestSchema>

export const TestSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The test's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The test's name." }))
      .exactOptional(),
    type: z
      .intersection(
        TestTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    created: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'When the test was created.' }))
      .exactOptional(),
    status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The test's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    result: z
      .intersection(
        ExecutionResultSchema,
        z
          .any()
          .meta({
            description:
              "<p>The test's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    started: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The test's start time." }))
      .exactOptional(),
    stopped: z
      .intersection(DateTimeSchema, z.any().meta({ description: "The test's stop time." }))
      .exactOptional(),
    counters: z
      .intersection(CountersSchema, z.any().meta({ description: "The test's result counters." }))
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: "A message about the test's result." }),
      )
      .exactOptional(),
    deviceMinutes: z
      .intersection(
        DeviceMinutesSchema,
        z
          .any()
          .meta({
            description: 'Represents the total (metered or unmetered) minutes used by the test.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a condition that is evaluated.' })

export type Test = z.infer<typeof TestSchema>

export const GetTestResultSchema = z
  .object({
    test: z
      .intersection(
        TestSchema,
        z.any().meta({ description: 'A test condition that is evaluated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a get test request.', examples: [{ test: {} }] })

export type GetTestResult = z.infer<typeof GetTestResultSchema>

export const GetTestRequestSchema = z
  .object({
    arn: z.intersection(AmazonResourceNameSchema, z.any().meta({ description: "The test's ARN." })),
  })
  .meta({ description: 'Represents a request to the get test operation.' })

export type GetTestRequest = z.infer<typeof GetTestRequestSchema>

export const GetTestGridProjectResultSchema = z.object({
  testGridProject: z
    .intersection(TestGridProjectSchema, z.any().meta({ description: 'A <a>TestGridProject</a>.' }))
    .exactOptional(),
})

export type GetTestGridProjectResult = z.infer<typeof GetTestGridProjectResultSchema>

export const GetTestGridProjectRequestSchema = z.object({
  projectArn: z.intersection(
    DeviceFarmArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the Selenium testing project, from either <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
      }),
  ),
})

export type GetTestGridProjectRequest = z.infer<typeof GetTestGridProjectRequestSchema>

export const TestGridSessionStatusSchema = z.enum(['ACTIVE', 'CLOSED', 'ERRORED'])

export type TestGridSessionStatus = z.infer<typeof TestGridSessionStatusSchema>

export const TestGridSessionSchema = z
  .object({
    arn: z
      .intersection(DeviceFarmArnSchema, z.any().meta({ description: 'The ARN of the session.' }))
      .exactOptional(),
    status: z
      .intersection(
        TestGridSessionStatusSchema,
        z.any().meta({ description: 'The state of the session.' }),
      )
      .exactOptional(),
    created: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the session was started.' }),
      )
      .exactOptional(),
    ended: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'The time the session ended.' }))
      .exactOptional(),
    billingMinutes: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: 'The number of billed minutes that were used for this session. ' }),
      )
      .exactOptional(),
    seleniumProperties: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A JSON object of options and parameters passed to the Selenium WebDriver.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <a>TestGridSession</a> is a single instance of a browser launched from the URL provided by a call to <a>CreateTestGridUrl</a>.',
  })

export type TestGridSession = z.infer<typeof TestGridSessionSchema>

export const GetTestGridSessionResultSchema = z.object({
  testGridSession: z
    .intersection(
      TestGridSessionSchema,
      z.any().meta({ description: 'The <a>TestGridSession</a> that was requested.' }),
    )
    .exactOptional(),
})

export type GetTestGridSessionResult = z.infer<typeof GetTestGridSessionResultSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const GetTestGridSessionRequestSchema = z.object({
  projectArn: z
    .intersection(
      DeviceFarmArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the project that this session belongs to. See <a>CreateTestGridProject</a> and <a>ListTestGridProjects</a>.',
        }),
    )
    .exactOptional(),
  sessionId: z
    .intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'An ID associated with this session.' }),
    )
    .exactOptional(),
  sessionArn: z
    .intersection(
      DeviceFarmArnSchema,
      z.any().meta({ description: 'An ARN that uniquely identifies a <a>TestGridSession</a>.' }),
    )
    .exactOptional(),
})

export type GetTestGridSessionRequest = z.infer<typeof GetTestGridSessionRequestSchema>

export const GetUploadResultSchema = z
  .object({
    upload: z
      .intersection(
        UploadSchema,
        z
          .any()
          .meta({
            description:
              'An app or a set of one or more tests to upload or that have been uploaded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a get upload request.',
    examples: [{ upload: {} }],
  })

export type GetUploadResult = z.infer<typeof GetUploadResultSchema>

export const GetUploadRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The upload's ARN." }),
    ),
  })
  .meta({ description: 'Represents a request to the get upload operation.' })

export type GetUploadRequest = z.infer<typeof GetUploadRequestSchema>

export const GetVPCEConfigurationResultSchema = z.object({
  vpceConfiguration: z
    .intersection(
      VPCEConfigurationSchema,
      z
        .any()
        .meta({
          description: 'An object that contains information about your VPC endpoint configuration.',
        }),
    )
    .exactOptional(),
})

export type GetVPCEConfigurationResult = z.infer<typeof GetVPCEConfigurationResultSchema>

export const GetVPCEConfigurationRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to describe.',
      }),
  ),
})

export type GetVPCEConfigurationRequest = z.infer<typeof GetVPCEConfigurationRequestSchema>

export const InstallToRemoteAccessSessionResultSchema = z
  .object({
    appUpload: z
      .intersection(
        UploadSchema,
        z.any().meta({ description: 'An app to upload or that has been uploaded.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server after AWS Device Farm makes a request to install to a remote access session.',
    examples: [{ appUpload: {} }],
  })

export type InstallToRemoteAccessSessionResult = z.infer<
  typeof InstallToRemoteAccessSessionResultSchema
>

export const InstallToRemoteAccessSessionRequestSchema = z
  .object({
    remoteAccessSessionArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the remote access session about which you are requesting information.',
        }),
    ),
    appArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({ description: 'The ARN of the app about which you are requesting information.' }),
    ),
  })
  .meta({
    description:
      'Represents the request to install an Android application (in .apk format) or an iOS application (in .ipa format) as part of a remote access session.',
  })

export type InstallToRemoteAccessSessionRequest = z.infer<
  typeof InstallToRemoteAccessSessionRequestSchema
>

export const ArtifactTypeSchema = z.enum([
  'UNKNOWN',
  'SCREENSHOT',
  'DEVICE_LOG',
  'MESSAGE_LOG',
  'VIDEO_LOG',
  'RESULT_LOG',
  'SERVICE_LOG',
  'WEBKIT_LOG',
  'INSTRUMENTATION_OUTPUT',
  'EXERCISER_MONKEY_OUTPUT',
  'CALABASH_JSON_OUTPUT',
  'CALABASH_PRETTY_OUTPUT',
  'CALABASH_STANDARD_OUTPUT',
  'CALABASH_JAVA_XML_OUTPUT',
  'AUTOMATION_OUTPUT',
  'APPIUM_SERVER_OUTPUT',
  'APPIUM_JAVA_OUTPUT',
  'APPIUM_JAVA_XML_OUTPUT',
  'APPIUM_PYTHON_OUTPUT',
  'APPIUM_PYTHON_XML_OUTPUT',
  'EXPLORER_EVENT_LOG',
  'EXPLORER_SUMMARY_LOG',
  'APPLICATION_CRASH_REPORT',
  'XCTEST_LOG',
  'VIDEO',
  'CUSTOMER_ARTIFACT',
  'CUSTOMER_ARTIFACT_LOG',
  'TESTSPEC_OUTPUT',
])

export type ArtifactType = z.infer<typeof ArtifactTypeSchema>

export const URLSchema = z.string().min(0).max(2048)

export type URL = z.infer<typeof URLSchema>

export const ArtifactSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The artifact's ARN." }))
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The artifact's name." }))
      .exactOptional(),
    type: z
      .intersection(
        ArtifactTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The artifact's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>UNKNOWN</p> </li> <li> <p>SCREENSHOT</p> </li> <li> <p>DEVICE_LOG</p> </li> <li> <p>MESSAGE_LOG</p> </li> <li> <p>VIDEO_LOG</p> </li> <li> <p>RESULT_LOG</p> </li> <li> <p>SERVICE_LOG</p> </li> <li> <p>WEBKIT_LOG</p> </li> <li> <p>INSTRUMENTATION_OUTPUT</p> </li> <li> <p>EXERCISER_MONKEY_OUTPUT: the artifact (log) generated by an Android fuzz test.</p> </li> <li> <p>CALABASH_JSON_OUTPUT</p> </li> <li> <p>CALABASH_PRETTY_OUTPUT</p> </li> <li> <p>CALABASH_STANDARD_OUTPUT</p> </li> <li> <p>CALABASH_JAVA_XML_OUTPUT</p> </li> <li> <p>AUTOMATION_OUTPUT</p> </li> <li> <p>APPIUM_SERVER_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_XML_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_XML_OUTPUT</p> </li> <li> <p>EXPLORER_EVENT_LOG</p> </li> <li> <p>EXPLORER_SUMMARY_LOG</p> </li> <li> <p>APPLICATION_CRASH_REPORT</p> </li> <li> <p>XCTEST_LOG</p> </li> <li> <p>VIDEO</p> </li> <li> <p>CUSTOMER_ARTIFACT</p> </li> <li> <p>CUSTOMER_ARTIFACT_LOG</p> </li> <li> <p>TESTSPEC_OUTPUT</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    extension: z
      .intersection(StringSchema, z.any().meta({ description: "The artifact's file extension." }))
      .exactOptional(),
    url: z
      .intersection(
        URLSchema,
        z
          .any()
          .meta({
            description:
              "The presigned Amazon S3 URL that can be used with a GET request to download the artifact's file.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a test. Examples of artifacts include logs and screenshots.',
  })

export type Artifact = z.infer<typeof ArtifactSchema>

export const ArtifactsSchema = z.array(ArtifactSchema)

export type Artifacts = z.infer<typeof ArtifactsSchema>

export const ListArtifactsResultSchema = z
  .object({
    artifacts: z
      .intersection(
        ArtifactsSchema,
        z.any().meta({ description: 'Information about the artifacts.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a list artifacts operation.' })

export type ListArtifactsResult = z.infer<typeof ListArtifactsResultSchema>

export const ArtifactCategorySchema = z.enum(['SCREENSHOT', 'FILE', 'LOG'])

export type ArtifactCategory = z.infer<typeof ArtifactCategorySchema>

export const ListArtifactsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The run, job, suite, or test ARN.' }),
    ),
    type: z.intersection(
      ArtifactCategorySchema,
      z
        .any()
        .meta({
          description:
            "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list artifacts operation.' })

export type ListArtifactsRequest = z.infer<typeof ListArtifactsRequestSchema>

export const ListDeviceInstancesResultSchema = z.object({
  deviceInstances: z
    .intersection(
      DeviceInstancesSchema,
      z
        .any()
        .meta({ description: 'An object that contains information about your device instances.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListDeviceInstancesResult = z.infer<typeof ListDeviceInstancesResultSchema>

export const ListDeviceInstancesRequestSchema = z.object({
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'An integer that specifies the maximum number of items you want to return in the API response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListDeviceInstancesRequest = z.infer<typeof ListDeviceInstancesRequestSchema>

export const DevicePoolsSchema = z.array(DevicePoolSchema)

export type DevicePools = z.infer<typeof DevicePoolsSchema>

export const ListDevicePoolsResultSchema = z
  .object({
    devicePools: z
      .intersection(
        DevicePoolsSchema,
        z.any().meta({ description: 'Information about the device pools.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list device pools request.',
    examples: [
      {
        devicePools: [
          {
            name: 'Top Devices',
            arn: 'arn:aws:devicefarm:us-west-2::devicepool:082d10e5-d7d7-48a5-ba5c-12345EXAMPLE',
            description: 'Top devices',
            rules: [
              {
                value:
                  '["arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE"]',
                attribute: 'ARN',
                operator: 'IN',
              },
            ],
          },
          {
            name: 'My Android Device Pool',
            arn: 'arn:aws:devicefarm:us-west-2:123456789101:devicepool:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/bf96e75a-28f6-4e61-b6a7-12345EXAMPLE',
            description: 'Samsung Galaxy Android devices',
            rules: [
              {
                value:
                  '["arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE"]',
                attribute: 'ARN',
                operator: 'IN',
              },
            ],
          },
        ],
      },
    ],
  })

export type ListDevicePoolsResult = z.infer<typeof ListDevicePoolsResultSchema>

export const ListDevicePoolsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The project ARN.' }),
    ),
    type: z
      .intersection(
        DevicePoolTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a list device pools request.' })

export type ListDevicePoolsRequest = z.infer<typeof ListDevicePoolsRequestSchema>

export const DevicesSchema = z.array(DeviceSchema)

export type Devices = z.infer<typeof DevicesSchema>

export const ListDevicesResultSchema = z
  .object({
    devices: z
      .intersection(DevicesSchema, z.any().meta({ description: 'Information about the devices.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a list devices operation.', examples: [{}] })

export type ListDevicesResult = z.infer<typeof ListDevicesResultSchema>

export const ListDevicesRequestSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
    filters: z
      .intersection(
        DeviceFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Used to select a set of devices. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p>Attribute: The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this attribute is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p>Operator: The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p>Values: An array of one or more filter values.</p> <ul> <li> <p>The IN and NOT_IN operators take a values array that has one or more elements.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> <li> <p>In a request, the AVAILABILITY attribute takes the following values: AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a list devices request.' })

export type ListDevicesRequest = z.infer<typeof ListDevicesRequestSchema>

export const InstanceProfilesSchema = z.array(InstanceProfileSchema)

export type InstanceProfiles = z.infer<typeof InstanceProfilesSchema>

export const ListInstanceProfilesResultSchema = z.object({
  instanceProfiles: z
    .intersection(
      InstanceProfilesSchema,
      z
        .any()
        .meta({ description: 'An object that contains information about your instance profiles.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListInstanceProfilesResult = z.infer<typeof ListInstanceProfilesResultSchema>

export const ListInstanceProfilesRequestSchema = z.object({
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'An integer that specifies the maximum number of items you want to return in the API response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListInstanceProfilesRequest = z.infer<typeof ListInstanceProfilesRequestSchema>

export const JobsSchema = z.array(JobSchema)

export type Jobs = z.infer<typeof JobsSchema>

export const ListJobsResultSchema = z
  .object({
    jobs: z
      .intersection(JobsSchema, z.any().meta({ description: 'Information about the jobs.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the result of a list jobs request.' })

export type ListJobsResult = z.infer<typeof ListJobsResultSchema>

export const ListJobsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The run's Amazon Resource Name (ARN)." }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list jobs operation.' })

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const NetworkProfilesSchema = z.array(NetworkProfileSchema)

export type NetworkProfiles = z.infer<typeof NetworkProfilesSchema>

export const ListNetworkProfilesResultSchema = z.object({
  networkProfiles: z
    .intersection(
      NetworkProfilesSchema,
      z.any().meta({ description: 'A list of the available network profiles.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListNetworkProfilesResult = z.infer<typeof ListNetworkProfilesResultSchema>

export const ListNetworkProfilesRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to list network profiles.',
      }),
  ),
  type: z
    .intersection(
      NetworkProfileTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of network profile to return information about. Valid values are listed here.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListNetworkProfilesRequest = z.infer<typeof ListNetworkProfilesRequestSchema>

export const OfferingPromotionIdentifierSchema = z.string().min(4)

export type OfferingPromotionIdentifier = z.infer<typeof OfferingPromotionIdentifierSchema>

export const OfferingPromotionSchema = z
  .object({
    id: z
      .intersection(
        OfferingPromotionIdentifierSchema,
        z.any().meta({ description: 'The ID of the offering promotion.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'A string that describes the offering promotion.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents information about an offering promotion.' })

export type OfferingPromotion = z.infer<typeof OfferingPromotionSchema>

export const OfferingPromotionsSchema = z.array(OfferingPromotionSchema)

export type OfferingPromotions = z.infer<typeof OfferingPromotionsSchema>

export const ListOfferingPromotionsResultSchema = z.object({
  offeringPromotions: z
    .intersection(
      OfferingPromotionsSchema,
      z.any().meta({ description: 'Information about the offering promotions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier to be used in the next call to this operation, to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListOfferingPromotionsResult = z.infer<typeof ListOfferingPromotionsResultSchema>

export const ListOfferingPromotionsRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListOfferingPromotionsRequest = z.infer<typeof ListOfferingPromotionsRequestSchema>

export const TransactionIdentifierSchema = z.string().min(32)

export type TransactionIdentifier = z.infer<typeof TransactionIdentifierSchema>

export const OfferingTransactionSchema = z
  .object({
    offeringStatus: z
      .intersection(
        OfferingStatusSchema,
        z.any().meta({ description: 'The status of an offering transaction.' }),
      )
      .exactOptional(),
    transactionId: z
      .intersection(
        TransactionIdentifierSchema,
        z.any().meta({ description: 'The transaction ID of the offering transaction.' }),
      )
      .exactOptional(),
    offeringPromotionId: z
      .intersection(
        OfferingPromotionIdentifierSchema,
        z.any().meta({ description: 'The ID that corresponds to a device offering promotion.' }),
      )
      .exactOptional(),
    createdOn: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date on which an offering transaction was created.' }),
      )
      .exactOptional(),
    cost: z
      .intersection(
        MonetaryAmountSchema,
        z.any().meta({ description: 'The cost of an offering transaction.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of an offering transaction.' })

export type OfferingTransaction = z.infer<typeof OfferingTransactionSchema>

export const OfferingTransactionsSchema = z.array(OfferingTransactionSchema)

export type OfferingTransactions = z.infer<typeof OfferingTransactionsSchema>

export const ListOfferingTransactionsResultSchema = z
  .object({
    offeringTransactions: z
      .intersection(
        OfferingTransactionsSchema,
        z
          .any()
          .meta({
            description:
              'The audit log of subscriptions you have purchased and modified through AWS Device Farm.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Returns the transaction log of the specified offerings.',
    examples: [
      {
        offeringTransactions: [
          {
            cost: { amount: 0, currencyCode: 'USD' },
            createdOn: '1470021420',
            offeringStatus: {
              type: 'RENEW',
              effectiveOn: '1472688000',
              offering: {
                type: 'RECURRING',
                description: 'Android Remote Access Unmetered Device Slot',
                id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
                platform: 'ANDROID',
              },
              quantity: 0,
            },
            transactionId: '03728003-d1ea-4851-abd6-12345EXAMPLE',
          },
          {
            cost: { amount: 250, currencyCode: 'USD' },
            createdOn: '1470021420',
            offeringStatus: {
              type: 'PURCHASE',
              effectiveOn: '1470021420',
              offering: {
                type: 'RECURRING',
                description: 'Android Remote Access Unmetered Device Slot',
                id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
                platform: 'ANDROID',
              },
              quantity: 1,
            },
            transactionId: '56820b6e-06bd-473a-8ff8-12345EXAMPLE',
          },
          {
            cost: { amount: 175, currencyCode: 'USD' },
            createdOn: '1465538520',
            offeringStatus: {
              type: 'PURCHASE',
              effectiveOn: '1465538520',
              offering: {
                type: 'RECURRING',
                description: 'Android Unmetered Device Slot',
                id: '8980F81C-00D7-469D-8EC6-12345EXAMPLE',
                platform: 'ANDROID',
              },
              quantity: 1,
            },
            transactionId: '953ae2c6-d760-4a04-9597-12345EXAMPLE',
          },
          {
            cost: { amount: 8.07, currencyCode: 'USD' },
            createdOn: '1459344300',
            offeringStatus: {
              type: 'PURCHASE',
              effectiveOn: '1459344300',
              offering: {
                type: 'RECURRING',
                description: 'iOS Unmetered Device Slot',
                id: 'A53D4D73-A6F6-4B82-A0B0-12345EXAMPLE',
                platform: 'IOS',
              },
              quantity: 1,
            },
            transactionId: '2baf9021-ae3e-47f5-ab52-12345EXAMPLE',
          },
        ],
      },
    ],
  })

export type ListOfferingTransactionsResult = z.infer<typeof ListOfferingTransactionsResultSchema>

export const ListOfferingTransactionsRequestSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to list the offering transaction history.' })

export type ListOfferingTransactionsRequest = z.infer<typeof ListOfferingTransactionsRequestSchema>

export const OfferingsSchema = z.array(OfferingSchema)

export type Offerings = z.infer<typeof OfferingsSchema>

export const ListOfferingsResultSchema = z
  .object({
    offerings: z
      .intersection(
        OfferingsSchema,
        z.any().meta({ description: 'A value that represents the list offering results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the return values of the list of offerings.',
    examples: [
      {
        offerings: [
          {
            type: 'RECURRING',
            description: 'iOS Unmetered Device Slot',
            id: 'A53D4D73-A6F6-4B82-A0B0-12345EXAMPLE',
            platform: 'IOS',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
          {
            type: 'RECURRING',
            description: 'Android Unmetered Device Slot',
            id: '8980F81C-00D7-469D-8EC6-12345EXAMPLE',
            platform: 'ANDROID',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
          {
            type: 'RECURRING',
            description: 'Android Remote Access Unmetered Device Slot',
            id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
            platform: 'ANDROID',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
          {
            type: 'RECURRING',
            description: 'iOS Remote Access Unmetered Device Slot',
            id: '552B4DAD-A6C9-45C4-94FB-12345EXAMPLE',
            platform: 'IOS',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
        ],
      },
    ],
  })

export type ListOfferingsResult = z.infer<typeof ListOfferingsResultSchema>

export const ListOfferingsRequestSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the request to list all offerings.' })

export type ListOfferingsRequest = z.infer<typeof ListOfferingsRequestSchema>

export const ProjectsSchema = z.array(ProjectSchema)

export type Projects = z.infer<typeof ProjectsSchema>

export const ListProjectsResultSchema = z
  .object({
    projects: z
      .intersection(
        ProjectsSchema,
        z.any().meta({ description: 'Information about the projects.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list projects request.',
    examples: [
      {
        projects: [
          {
            name: 'My Test Project',
            arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:7ad300ed-8183-41a7-bf94-12345EXAMPLE',
            created: '1453163262.105',
          },
          {
            name: 'Hello World',
            arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:d6b087d9-56db-4e44-b9ec-12345EXAMPLE',
            created: '1470350112.439',
          },
        ],
      },
    ],
  })

export type ListProjectsResult = z.infer<typeof ListProjectsResultSchema>

export const ListProjectsRequestSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list projects operation.' })

export type ListProjectsRequest = z.infer<typeof ListProjectsRequestSchema>

export const RemoteAccessSessionsSchema = z.array(RemoteAccessSessionSchema)

export type RemoteAccessSessions = z.infer<typeof RemoteAccessSessionsSchema>

export const ListRemoteAccessSessionsResultSchema = z
  .object({
    remoteAccessSessions: z
      .intersection(
        RemoteAccessSessionsSchema,
        z
          .any()
          .meta({
            description:
              'A container that represents the metadata from the service about each remote access session you are requesting.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server after AWS Device Farm makes a request to return information about the remote access session.',
    examples: [{ remoteAccessSessions: [] }],
  })

export type ListRemoteAccessSessionsResult = z.infer<typeof ListRemoteAccessSessionsResultSchema>

export const ListRemoteAccessSessionsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the project about which you are requesting information.',
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the request to return information about the remote access session.',
  })

export type ListRemoteAccessSessionsRequest = z.infer<typeof ListRemoteAccessSessionsRequestSchema>

export const RunsSchema = z.array(RunSchema)

export type Runs = z.infer<typeof RunsSchema>

export const ListRunsResultSchema = z
  .object({
    runs: z
      .intersection(RunsSchema, z.any().meta({ description: 'Information about the runs.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list runs request.',
    examples: [
      {
        runs: [
          {
            name: 'My Test Run',
            type: 'BUILTIN_EXPLORER',
            arn: 'arn:aws:devicefarm:us-west-2:123456789101:run:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/0fcac17b-6122-44d7-ae5a-12345EXAMPLE',
            billingMethod: 'METERED',
            completedJobs: 0,
            counters: {
              errored: 0,
              failed: 0,
              passed: 0,
              skipped: 0,
              stopped: 0,
              total: 0,
              warned: 0,
            },
            created: '1472667509.852',
            deviceMinutes: { metered: 0, total: 0, unmetered: 0 },
            platform: 'ANDROID',
            result: 'PENDING',
            status: 'RUNNING',
            totalJobs: 3,
          },
        ],
      },
    ],
  })

export type ListRunsResult = z.infer<typeof ListRunsResultSchema>

export const ListRunsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
        }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list runs operation.' })

export type ListRunsRequest = z.infer<typeof ListRunsRequestSchema>

export const SampleTypeSchema = z.enum([
  'CPU',
  'MEMORY',
  'THREADS',
  'RX_RATE',
  'TX_RATE',
  'RX',
  'TX',
  'NATIVE_FRAMES',
  'NATIVE_FPS',
  'NATIVE_MIN_DRAWTIME',
  'NATIVE_AVG_DRAWTIME',
  'NATIVE_MAX_DRAWTIME',
  'OPENGL_FRAMES',
  'OPENGL_FPS',
  'OPENGL_MIN_DRAWTIME',
  'OPENGL_AVG_DRAWTIME',
  'OPENGL_MAX_DRAWTIME',
])

export type SampleType = z.infer<typeof SampleTypeSchema>

export const SampleSchema = z
  .object({
    arn: z
      .intersection(AmazonResourceNameSchema, z.any().meta({ description: "The sample's ARN." }))
      .exactOptional(),
    type: z
      .intersection(
        SampleTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The sample's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>CPU: A CPU sample type. This is expressed as the app processing CPU time (including child processes) as reported by process, as a percentage.</p> </li> <li> <p>MEMORY: A memory usage sample type. This is expressed as the total proportional set size of an app process, in kilobytes.</p> </li> <li> <p>NATIVE_AVG_DRAWTIME</p> </li> <li> <p>NATIVE_FPS</p> </li> <li> <p>NATIVE_FRAMES</p> </li> <li> <p>NATIVE_MAX_DRAWTIME</p> </li> <li> <p>NATIVE_MIN_DRAWTIME</p> </li> <li> <p>OPENGL_AVG_DRAWTIME</p> </li> <li> <p>OPENGL_FPS</p> </li> <li> <p>OPENGL_FRAMES</p> </li> <li> <p>OPENGL_MAX_DRAWTIME</p> </li> <li> <p>OPENGL_MIN_DRAWTIME</p> </li> <li> <p>RX</p> </li> <li> <p>RX_RATE: The total number of bytes per second (TCP and UDP) that are sent, by app process.</p> </li> <li> <p>THREADS: A threads sample type. This is expressed as the total number of threads per app process.</p> </li> <li> <p>TX</p> </li> <li> <p>TX_RATE: The total number of bytes per second (TCP and UDP) that are received, by app process.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    url: z
      .intersection(
        URLSchema,
        z
          .any()
          .meta({
            description:
              "The presigned Amazon S3 URL that can be used with a GET request to download the sample's file.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a sample of performance data.' })

export type Sample = z.infer<typeof SampleSchema>

export const SamplesSchema = z.array(SampleSchema)

export type Samples = z.infer<typeof SamplesSchema>

export const ListSamplesResultSchema = z
  .object({
    samples: z
      .intersection(SamplesSchema, z.any().meta({ description: 'Information about the samples.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list samples request.',
    examples: [{ samples: [] }],
  })

export type ListSamplesResult = z.infer<typeof ListSamplesResultSchema>

export const ListSamplesRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the job used to list samples.' }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list samples operation.' })

export type ListSamplesRequest = z.infer<typeof ListSamplesRequestSchema>

export const SuitesSchema = z.array(SuiteSchema)

export type Suites = z.infer<typeof SuitesSchema>

export const ListSuitesResultSchema = z
  .object({
    suites: z
      .intersection(SuitesSchema, z.any().meta({ description: 'Information about the suites.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list suites request.',
    examples: [{ suites: [] }],
  })

export type ListSuitesResult = z.infer<typeof ListSuitesResultSchema>

export const ListSuitesRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The job's Amazon Resource Name (ARN)." }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list suites operation.' })

export type ListSuitesRequest = z.infer<typeof ListSuitesRequestSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor in a tag category (key).',
        }),
    ),
  })
  .meta({
    description:
      'The metadata that you apply to a resource to help you categorize and organize it. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).max(150)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    DeviceFarmArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource or resources for which to list tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TestGridProjectsSchema = z.array(TestGridProjectSchema)

export type TestGridProjects = z.infer<typeof TestGridProjectsSchema>

export const ListTestGridProjectsResultSchema = z.object({
  testGridProjects: z
    .intersection(
      TestGridProjectsSchema,
      z
        .any()
        .meta({
          description:
            'The list of TestGridProjects, based on a <a>ListTestGridProjectsRequest</a>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'Used for pagination. Pass into <a>ListTestGridProjects</a> to get more results in a paginated request.',
        }),
    )
    .exactOptional(),
})

export type ListTestGridProjectsResult = z.infer<typeof ListTestGridProjectsResultSchema>

export const MaxPageSizeSchema = z.int().min(1).max(1000)

export type MaxPageSize = z.infer<typeof MaxPageSizeSchema>

export const ListTestGridProjectsRequestSchema = z.object({
  maxResult: z
    .intersection(
      MaxPageSizeSchema,
      z.any().meta({ description: 'Return no more than this number of results.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'From a response, used to continue a paginated listing. ' }),
    )
    .exactOptional(),
})

export type ListTestGridProjectsRequest = z.infer<typeof ListTestGridProjectsRequestSchema>

export const TestGridSessionActionSchema = z
  .object({
    action: z
      .intersection(StringSchema, z.any().meta({ description: 'The action taken by the session.' }))
      .exactOptional(),
    started: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the session invoked the action.' }),
      )
      .exactOptional(),
    duration: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds, that the action took to complete in the browser.',
          }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'HTTP status code returned to the browser when the action was taken.',
          }),
      )
      .exactOptional(),
    requestMethod: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'HTTP method that the browser used to make the request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An action taken by a <a>TestGridSession</a> browser instance.' })

export type TestGridSessionAction = z.infer<typeof TestGridSessionActionSchema>

export const TestGridSessionActionsSchema = z.array(TestGridSessionActionSchema)

export type TestGridSessionActions = z.infer<typeof TestGridSessionActionsSchema>

export const ListTestGridSessionActionsResultSchema = z.object({
  actions: z
    .intersection(
      TestGridSessionActionsSchema,
      z.any().meta({ description: 'The action taken by the session.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListTestGridSessionActionsResult = z.infer<
  typeof ListTestGridSessionActionsResultSchema
>

export const ListTestGridSessionActionsRequestSchema = z.object({
  sessionArn: z.intersection(
    DeviceFarmArnSchema,
    z.any().meta({ description: 'The ARN of the session to retrieve.' }),
  ),
  maxResult: z
    .intersection(
      MaxPageSizeSchema,
      z.any().meta({ description: 'The maximum number of sessions to return per response.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListTestGridSessionActionsRequest = z.infer<
  typeof ListTestGridSessionActionsRequestSchema
>

export const TestGridSessionArtifactTypeSchema = z.enum(['UNKNOWN', 'VIDEO', 'SELENIUM_LOG'])

export type TestGridSessionArtifactType = z.infer<typeof TestGridSessionArtifactTypeSchema>

export const TestGridSessionArtifactSchema = z
  .object({
    filename: z
      .intersection(StringSchema, z.any().meta({ description: 'The file name of the artifact.' }))
      .exactOptional(),
    type: z
      .intersection(
        TestGridSessionArtifactTypeSchema,
        z.any().meta({ description: 'The kind of artifact.' }),
      )
      .exactOptional(),
    url: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: 'A semi-stable URL to the content of the object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Artifacts are video and other files that are produced in the process of running a browser in an automated context. </p> <note> <p>Video elements might be broken up into multiple artifacts as they grow in size during creation. </p> </note>',
  })

export type TestGridSessionArtifact = z.infer<typeof TestGridSessionArtifactSchema>

export const TestGridSessionArtifactsSchema = z.array(TestGridSessionArtifactSchema)

export type TestGridSessionArtifacts = z.infer<typeof TestGridSessionArtifactsSchema>

export const ListTestGridSessionArtifactsResultSchema = z.object({
  artifacts: z
    .intersection(
      TestGridSessionArtifactsSchema,
      z
        .any()
        .meta({
          description: 'A list of test grid session artifacts for a <a>TestGridSession</a>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListTestGridSessionArtifactsResult = z.infer<
  typeof ListTestGridSessionArtifactsResultSchema
>

export const TestGridSessionArtifactCategorySchema = z.enum(['VIDEO', 'LOG'])

export type TestGridSessionArtifactCategory = z.infer<typeof TestGridSessionArtifactCategorySchema>

export const ListTestGridSessionArtifactsRequestSchema = z.object({
  sessionArn: z.intersection(
    DeviceFarmArnSchema,
    z.any().meta({ description: 'The ARN of a <a>TestGridSession</a>. ' }),
  ),
  type: z
    .intersection(
      TestGridSessionArtifactCategorySchema,
      z.any().meta({ description: 'Limit results to a specified type of artifact.' }),
    )
    .exactOptional(),
  maxResult: z
    .intersection(
      MaxPageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to be returned by a request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListTestGridSessionArtifactsRequest = z.infer<
  typeof ListTestGridSessionArtifactsRequestSchema
>

export const TestGridSessionsSchema = z.array(TestGridSessionSchema)

export type TestGridSessions = z.infer<typeof TestGridSessionsSchema>

export const ListTestGridSessionsResultSchema = z.object({
  testGridSessions: z
    .intersection(
      TestGridSessionsSchema,
      z
        .any()
        .meta({
          description:
            'The sessions that match the criteria in a <a>ListTestGridSessionsRequest</a>. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListTestGridSessionsResult = z.infer<typeof ListTestGridSessionsResultSchema>

export const ListTestGridSessionsRequestSchema = z.object({
  projectArn: z.intersection(
    DeviceFarmArnSchema,
    z.any().meta({ description: 'ARN of a <a>TestGridProject</a>.' }),
  ),
  status: z
    .intersection(
      TestGridSessionStatusSchema,
      z.any().meta({ description: 'Return only sessions in this state.' }),
    )
    .exactOptional(),
  creationTimeAfter: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'Return only sessions created after this time.' }),
    )
    .exactOptional(),
  creationTimeBefore: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'Return only sessions created before this time.' }),
    )
    .exactOptional(),
  endTimeAfter: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'Return only sessions that ended after this time.' }),
    )
    .exactOptional(),
  endTimeBefore: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'Return only sessions that ended before this time.' }),
    )
    .exactOptional(),
  maxResult: z
    .intersection(
      MaxPageSizeSchema,
      z.any().meta({ description: 'Return only this many results at a time.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListTestGridSessionsRequest = z.infer<typeof ListTestGridSessionsRequestSchema>

export const TestsSchema = z.array(TestSchema)

export type Tests = z.infer<typeof TestsSchema>

export const ListTestsResultSchema = z
  .object({
    tests: z
      .intersection(TestsSchema, z.any().meta({ description: 'Information about the tests.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list tests request.',
    examples: [{ tests: [] }],
  })

export type ListTestsResult = z.infer<typeof ListTestsResultSchema>

export const ListTestsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The test suite's Amazon Resource Name (ARN)." }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list tests operation.' })

export type ListTestsRequest = z.infer<typeof ListTestsRequestSchema>

export const ProblemDetailSchema = z
  .object({
    arn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: "The problem detail's ARN." }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The problem detail's name." }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a problem detail.' })

export type ProblemDetail = z.infer<typeof ProblemDetailSchema>

export const ProblemSchema = z
  .object({
    run: z
      .intersection(
        ProblemDetailSchema,
        z.any().meta({ description: 'Information about the associated run.' }),
      )
      .exactOptional(),
    job: z
      .intersection(
        ProblemDetailSchema,
        z.any().meta({ description: 'Information about the associated job.' }),
      )
      .exactOptional(),
    suite: z
      .intersection(
        ProblemDetailSchema,
        z.any().meta({ description: 'Information about the associated suite.' }),
      )
      .exactOptional(),
    test: z
      .intersection(
        ProblemDetailSchema,
        z.any().meta({ description: 'Information about the associated test.' }),
      )
      .exactOptional(),
    device: z
      .intersection(
        DeviceSchema,
        z.any().meta({ description: 'Information about the associated device.' }),
      )
      .exactOptional(),
    result: z
      .intersection(
        ExecutionResultSchema,
        z
          .any()
          .meta({
            description:
              "<p>The problem's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: "A message about the problem's result." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a specific warning or failure.' })

export type Problem = z.infer<typeof ProblemSchema>

export const ProblemsSchema = z.array(ProblemSchema)

export type Problems = z.infer<typeof ProblemsSchema>

export const UniqueProblemSchema = z
  .object({
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: "A message about the unique problems' result." }),
      )
      .exactOptional(),
    problems: z
      .intersection(
        ProblemsSchema,
        z.any().meta({ description: 'Information about the problems.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of one or more problems, grouped by their result.' })

export type UniqueProblem = z.infer<typeof UniqueProblemSchema>

export const UniqueProblemsSchema = z.array(UniqueProblemSchema)

export type UniqueProblems = z.infer<typeof UniqueProblemsSchema>

export const UniqueProblemsByExecutionResultMapSchema = z.record(z.string(), UniqueProblemsSchema)

export type UniqueProblemsByExecutionResultMap = z.infer<
  typeof UniqueProblemsByExecutionResultMapSchema
>

export const ListUniqueProblemsResultSchema = z
  .object({
    uniqueProblems: z
      .intersection(
        UniqueProblemsByExecutionResultMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the unique problems.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list unique problems request.',
    examples: [{ uniqueProblems: {} }],
  })

export type ListUniqueProblemsResult = z.infer<typeof ListUniqueProblemsResultSchema>

export const ListUniqueProblemsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: "The unique problems' ARNs." }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list unique problems operation.' })

export type ListUniqueProblemsRequest = z.infer<typeof ListUniqueProblemsRequestSchema>

export const UploadsSchema = z.array(UploadSchema)

export type Uploads = z.infer<typeof UploadsSchema>

export const ListUploadsResultSchema = z
  .object({
    uploads: z
      .intersection(UploadsSchema, z.any().meta({ description: 'Information about the uploads.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a list uploads request.',
    examples: [{ uploads: [] }],
  })

export type ListUploadsResult = z.infer<typeof ListUploadsResultSchema>

export const ListUploadsRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the project for which you want to list uploads.',
        }),
    ),
    type: z
      .intersection(
        UploadTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of upload.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p> APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the list uploads operation.' })

export type ListUploadsRequest = z.infer<typeof ListUploadsRequestSchema>

export const VPCEConfigurationsSchema = z.array(VPCEConfigurationSchema)

export type VPCEConfigurations = z.infer<typeof VPCEConfigurationsSchema>

export const ListVPCEConfigurationsResultSchema = z.object({
  vpceConfigurations: z
    .intersection(
      VPCEConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>VPCEConfiguration</code> objects that contain information about your VPC endpoint configuration.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListVPCEConfigurationsResult = z.infer<typeof ListVPCEConfigurationsResultSchema>

export const ListVPCEConfigurationsRequestSchema = z.object({
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'An integer that specifies the maximum number of items you want to return in the API response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
    )
    .exactOptional(),
})

export type ListVPCEConfigurationsRequest = z.infer<typeof ListVPCEConfigurationsRequestSchema>

export const PurchaseOfferingResultSchema = z
  .object({
    offeringTransaction: z
      .intersection(
        OfferingTransactionSchema,
        z
          .any()
          .meta({ description: 'Represents the offering transaction for the purchase result.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The result of the purchase offering (for example, success or failure).',
    examples: [
      {
        offeringTransaction: {
          cost: { amount: 8.07, currencyCode: 'USD' },
          createdOn: '1472648340',
          offeringStatus: {
            type: 'PURCHASE',
            effectiveOn: '1472648340',
            offering: {
              type: 'RECURRING',
              description: 'Android Remote Access Unmetered Device Slot',
              id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
              platform: 'ANDROID',
            },
            quantity: 1,
          },
          transactionId: 'd30614ed-1b03-404c-9893-12345EXAMPLE',
        },
      },
    ],
  })

export type PurchaseOfferingResult = z.infer<typeof PurchaseOfferingResultSchema>

export const PurchaseOfferingRequestSchema = z
  .object({
    offeringId: z.intersection(
      OfferingIdentifierSchema,
      z.any().meta({ description: 'The ID of the offering.' }),
    ),
    quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The number of device slots to purchase in an offering request.' }),
    ),
    offeringPromotionId: z
      .intersection(
        OfferingPromotionIdentifierSchema,
        z
          .any()
          .meta({ description: 'The ID of the offering promotion to be applied to the purchase.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request for a purchase offering.' })

export type PurchaseOfferingRequest = z.infer<typeof PurchaseOfferingRequestSchema>

export const RenewOfferingResultSchema = z
  .object({
    offeringTransaction: z
      .intersection(
        OfferingTransactionSchema,
        z
          .any()
          .meta({
            description: 'Represents the status of the offering transaction for the renewal.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The result of a renewal offering.',
    examples: [
      {
        offeringTransaction: {
          cost: { amount: 250, currencyCode: 'USD' },
          createdOn: '1472648880',
          offeringStatus: {
            type: 'RENEW',
            effectiveOn: '1472688000',
            offering: {
              type: 'RECURRING',
              description: 'Android Remote Access Unmetered Device Slot',
              id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
              platform: 'ANDROID',
            },
            quantity: 1,
          },
          transactionId: 'e90f1405-8c35-4561-be43-12345EXAMPLE',
        },
      },
    ],
  })

export type RenewOfferingResult = z.infer<typeof RenewOfferingResultSchema>

export const RenewOfferingRequestSchema = z
  .object({
    offeringId: z.intersection(
      OfferingIdentifierSchema,
      z.any().meta({ description: 'The ID of a request to renew an offering.' }),
    ),
    quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The quantity requested in an offering renewal.' }),
    ),
  })
  .meta({ description: 'A request that represents an offering renewal.' })

export type RenewOfferingRequest = z.infer<typeof RenewOfferingRequestSchema>

export const ScheduleRunResultSchema = z
  .object({
    run: z
      .intersection(
        RunSchema,
        z.any().meta({ description: 'Information about the scheduled run.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of a schedule run request.',
    examples: [{ run: {} }],
  })

export type ScheduleRunResult = z.infer<typeof ScheduleRunResultSchema>

export const DeviceSelectionConfigurationSchema = z
  .object({
    filters: z.intersection(
      DeviceFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Used to dynamically select a set of devices for a test run. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p> <b>Attribute</b> </p> <p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p> <b>Operator</b> </p> <p>The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p> <b>Values</b> </p> <p>An array of one or more filter values.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul> </li> </ul>',
        }),
    ),
    maxDevices: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of devices to be included in a test run.' }),
    ),
  })
  .meta({
    description:
      'Represents the device filters used in a test run and the maximum number of devices to be included in the run. It is passed in as the <code>deviceSelectionConfiguration</code> request parameter in <a>ScheduleRun</a>.',
  })

export type DeviceSelectionConfiguration = z.infer<typeof DeviceSelectionConfigurationSchema>

export const AccountsCleanupSchema = z.boolean()

export type AccountsCleanup = z.infer<typeof AccountsCleanupSchema>

export const AppPackagesCleanupSchema = z.boolean()

export type AppPackagesCleanup = z.infer<typeof AppPackagesCleanupSchema>

export const ExecutionConfigurationSchema = z
  .object({
    jobTimeoutMinutes: z
      .intersection(
        JobTimeoutMinutesSchema,
        z
          .any()
          .meta({ description: 'The number of minutes a test run executes before it times out.' }),
      )
      .exactOptional(),
    accountsCleanup: z
      .intersection(
        AccountsCleanupSchema,
        z
          .any()
          .meta({
            description:
              'True if account cleanup is enabled at the beginning of the test. Otherwise, false.',
          }),
      )
      .exactOptional(),
    appPackagesCleanup: z
      .intersection(
        AppPackagesCleanupSchema,
        z
          .any()
          .meta({
            description:
              'True if app package cleanup is enabled at the beginning of the test. Otherwise, false.',
          }),
      )
      .exactOptional(),
    videoCapture: z
      .intersection(
        VideoCaptureSchema,
        z
          .any()
          .meta({
            description:
              'Set to true to enable video capture. Otherwise, set to false. The default is true.',
          }),
      )
      .exactOptional(),
    skipAppResign: z
      .intersection(
        SkipAppResignSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents configuration information about a test run, such as the execution timeout (in minutes).',
  })

export type ExecutionConfiguration = z.infer<typeof ExecutionConfigurationSchema>

export const ScheduleRunRequestSchema = z
  .object({
    projectArn: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The ARN of the project for the run to be scheduled.' }),
    ),
    appArn: z
      .intersection(
        AmazonResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an application package to run tests against, created with <a>CreateUpload</a>. See <a>ListUploads</a>.',
          }),
      )
      .exactOptional(),
    devicePoolArn: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The ARN of the device pool for the run to be scheduled.' }),
      )
      .exactOptional(),
    deviceSelectionConfiguration: z
      .intersection(
        DeviceSelectionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The filter criteria used to dynamically select a set of devices for a test run and the maximum number of devices to be included in the run.</p> <p>Either <b> <code>devicePoolArn</code> </b> or <b> <code>deviceSelectionConfiguration</code> </b> is required in a request.</p>',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name for the run to be scheduled.' }),
      )
      .exactOptional(),
    test: z.intersection(
      ScheduleRunTestSchema,
      z.any().meta({ description: 'Information about the test for the run to be scheduled.' }),
    ),
    configuration: z
      .intersection(
        ScheduleRunConfigurationSchema,
        z
          .any()
          .meta({ description: 'Information about the settings for the run to be scheduled.' }),
      )
      .exactOptional(),
    executionConfiguration: z
      .intersection(
        ExecutionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies configuration information about a test run, such as the execution timeout (in minutes).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the schedule run operation.' })

export type ScheduleRunRequest = z.infer<typeof ScheduleRunRequestSchema>

export const IdempotencyExceptionSchema = z.any()

export type IdempotencyException = z.infer<typeof IdempotencyExceptionSchema>

export const StopJobResultSchema = z.object({
  job: z
    .intersection(JobSchema, z.any().meta({ description: 'The job that was stopped.' }))
    .exactOptional(),
})

export type StopJobResult = z.infer<typeof StopJobResultSchema>

export const StopJobRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description: 'Represents the Amazon Resource Name (ARN) of the Device Farm job to stop.',
      }),
  ),
})

export type StopJobRequest = z.infer<typeof StopJobRequestSchema>

export const StopRemoteAccessSessionResultSchema = z
  .object({
    remoteAccessSession: z
      .intersection(
        RemoteAccessSessionSchema,
        z
          .any()
          .meta({
            description:
              'A container that represents the metadata from the service about the remote access session you are stopping.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the response from the server that describes the remote access session when AWS Device Farm stops the session.',
  })

export type StopRemoteAccessSessionResult = z.infer<typeof StopRemoteAccessSessionResultSchema>

export const StopRemoteAccessSessionRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the remote access session to stop.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to stop the remote access session.' })

export type StopRemoteAccessSessionRequest = z.infer<typeof StopRemoteAccessSessionRequestSchema>

export const StopRunResultSchema = z
  .object({
    run: z
      .intersection(RunSchema, z.any().meta({ description: 'The run that was stopped.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the results of your stop run attempt.',
    examples: [{ run: {} }],
  })

export type StopRunResult = z.infer<typeof StopRunResultSchema>

export const StopRunRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description: 'Represents the Amazon Resource Name (ARN) of the Device Farm run to stop.',
        }),
    ),
  })
  .meta({ description: 'Represents the request to stop a specific run.' })

export type StopRunRequest = z.infer<typeof StopRunRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    DeviceFarmArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource or resources to which to add tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const TagPolicyExceptionSchema = z.any()

export type TagPolicyException = z.infer<typeof TagPolicyExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).max(150)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    DeviceFarmArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource or resources from which to delete tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of the tags to be removed.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDeviceInstanceResultSchema = z.object({
  deviceInstance: z
    .intersection(
      DeviceInstanceSchema,
      z
        .any()
        .meta({ description: 'An object that contains information about your device instance.' }),
    )
    .exactOptional(),
})

export type UpdateDeviceInstanceResult = z.infer<typeof UpdateDeviceInstanceResultSchema>

export const UpdateDeviceInstanceRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the device instance.' }),
  ),
  profileArn: z
    .intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the profile that you want to associate with the device instance.',
        }),
    )
    .exactOptional(),
  labels: z
    .intersection(
      InstanceLabelsSchema,
      z
        .any()
        .meta({
          description: 'An array of strings that you want to associate with the device instance.',
        }),
    )
    .exactOptional(),
})

export type UpdateDeviceInstanceRequest = z.infer<typeof UpdateDeviceInstanceRequestSchema>

export const UpdateDevicePoolResultSchema = z
  .object({
    devicePool: z
      .intersection(
        DevicePoolSchema,
        z.any().meta({ description: 'The device pool you just updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of an update device pool request.',
    examples: [{ devicePool: {} }],
  })

export type UpdateDevicePoolResult = z.infer<typeof UpdateDevicePoolResultSchema>

export const UpdateDevicePoolRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Device Farm device pool to update.',
        }),
    ),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({ description: 'A string that represents the name of the device pool to update.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'A description of the device pool to update.' }),
      )
      .exactOptional(),
    rules: z
      .intersection(
        RulesSchema,
        z
          .any()
          .meta({
            description:
              'Represents the rules to modify for the device pool. Updating rules is optional. If you update rules for your request, the update replaces the existing rules.',
          }),
      )
      .exactOptional(),
    maxDevices: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and that meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p> <p>If you use this parameter in your request, you cannot use the <code>clearMaxDevices</code> parameter in the same request.</p>',
          }),
      )
      .exactOptional(),
    clearMaxDevices: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets whether the <code>maxDevices</code> parameter applies to your device pool. If you set this parameter to <code>true</code>, the <code>maxDevices</code> parameter does not apply, and Device Farm does not limit the number of devices that it adds to your device pool. In this case, Device Farm adds all available devices that meet the criteria specified in the <code>rules</code> parameter.</p> <p>If you use this parameter in your request, you cannot use the <code>maxDevices</code> parameter in the same request.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the update device pool operation.' })

export type UpdateDevicePoolRequest = z.infer<typeof UpdateDevicePoolRequestSchema>

export const UpdateInstanceProfileResultSchema = z.object({
  instanceProfile: z
    .intersection(
      InstanceProfileSchema,
      z
        .any()
        .meta({ description: 'An object that contains information about your instance profile.' }),
    )
    .exactOptional(),
})

export type UpdateInstanceProfileResult = z.infer<typeof UpdateInstanceProfileResultSchema>

export const UpdateInstanceProfileRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
  ),
  name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The updated name for your instance profile.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'The updated description for your instance profile.' }),
    )
    .exactOptional(),
  packageCleanup: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The updated choice for whether you want to specify package cleanup. The default value is <code>false</code> for private devices.',
        }),
    )
    .exactOptional(),
  excludeAppPackagesFromCleanup: z
    .intersection(
      PackageIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run is over.</p> <p>The list of packages is only considered if you set <code>packageCleanup</code> to <code>true</code>.</p>',
        }),
    )
    .exactOptional(),
  rebootAfterUse: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The updated choice for whether you want to reboot the device after use. The default value is <code>true</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateInstanceProfileRequest = z.infer<typeof UpdateInstanceProfileRequestSchema>

export const UpdateNetworkProfileResultSchema = z.object({
  networkProfile: z
    .intersection(
      NetworkProfileSchema,
      z.any().meta({ description: 'A list of the available network profiles.' }),
    )
    .exactOptional(),
})

export type UpdateNetworkProfileResult = z.infer<typeof UpdateNetworkProfileResultSchema>

export const UpdateNetworkProfileRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to update network profile settings.',
      }),
  ),
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description: 'The name of the network profile about which you are returning information.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({
          description:
            'The description of the network profile about which you are returning information.',
        }),
    )
    .exactOptional(),
  type: z
    .intersection(
      NetworkProfileTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of network profile to return information about. Valid values are listed here.',
        }),
    )
    .exactOptional(),
  uplinkBandwidthBits: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
    )
    .exactOptional(),
  downlinkBandwidthBits: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
    )
    .exactOptional(),
  uplinkDelayMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  downlinkDelayMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  uplinkJitterMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  downlinkJitterMs: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
    )
    .exactOptional(),
  uplinkLossPercent: z
    .intersection(
      PercentIntegerSchema,
      z
        .any()
        .meta({
          description:
            'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
        }),
    )
    .exactOptional(),
  downlinkLossPercent: z
    .intersection(
      PercentIntegerSchema,
      z
        .any()
        .meta({
          description: 'Proportion of received packets that fail to arrive from 0 to 100 percent.',
        }),
    )
    .exactOptional(),
})

export type UpdateNetworkProfileRequest = z.infer<typeof UpdateNetworkProfileRequestSchema>

export const UpdateProjectResultSchema = z
  .object({
    project: z
      .intersection(ProjectSchema, z.any().meta({ description: 'The project to update.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Represents the result of an update project request.',
    examples: [
      {
        project: {
          name: 'NewName',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:8f75187d-101e-4625-accc-12345EXAMPLE',
          created: '1448400709.927',
        },
      },
    ],
  })

export type UpdateProjectResult = z.infer<typeof UpdateProjectResultSchema>

export const UpdateProjectRequestSchema = z
  .object({
    arn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the project whose name to update.',
        }),
    ),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'A string that represents the new name of the project that you are updating.',
          }),
      )
      .exactOptional(),
    defaultJobTimeoutMinutes: z
      .intersection(
        JobTimeoutMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes a test run in the project executes before it times out.',
          }),
      )
      .exactOptional(),
    vpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description: 'The VPC security groups and subnets that are attached to a project.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a request to the update project operation.' })

export type UpdateProjectRequest = z.infer<typeof UpdateProjectRequestSchema>

export const UpdateTestGridProjectResultSchema = z.object({
  testGridProject: z
    .intersection(
      TestGridProjectSchema,
      z.any().meta({ description: 'The project, including updated information.' }),
    )
    .exactOptional(),
})

export type UpdateTestGridProjectResult = z.infer<typeof UpdateTestGridProjectResultSchema>

export const UpdateTestGridProjectRequestSchema = z.object({
  projectArn: z.intersection(
    DeviceFarmArnSchema,
    z.any().meta({ description: 'ARN of the project to update.' }),
  ),
  name: z
    .intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'Human-readable name for the project.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      ResourceDescriptionSchema,
      z.any().meta({ description: 'Human-readable description for the project.' }),
    )
    .exactOptional(),
  vpcConfig: z
    .intersection(
      TestGridVpcConfigSchema,
      z
        .any()
        .meta({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
    )
    .exactOptional(),
})

export type UpdateTestGridProjectRequest = z.infer<typeof UpdateTestGridProjectRequestSchema>

export const UpdateUploadResultSchema = z.object({
  upload: z
    .intersection(
      UploadSchema,
      z.any().meta({ description: 'A test spec uploaded to Device Farm.' }),
    )
    .exactOptional(),
})

export type UpdateUploadResult = z.infer<typeof UpdateUploadResultSchema>

export const UpdateUploadRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the uploaded test spec.' }),
  ),
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            "The upload's test spec file name. The name must not contain any forward slashes (/). The test spec file name must end with the <code>.yaml</code> or <code>.yml</code> file extension.",
        }),
    )
    .exactOptional(),
  contentType: z
    .intersection(
      ContentTypeSchema,
      z
        .any()
        .meta({
          description: "The upload's content type (for example, <code>application/x-yaml</code>).",
        }),
    )
    .exactOptional(),
  editContent: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Set to true if the YAML file has changed and must be updated. Otherwise, set to false.',
        }),
    )
    .exactOptional(),
})

export type UpdateUploadRequest = z.infer<typeof UpdateUploadRequestSchema>

export const UpdateVPCEConfigurationResultSchema = z.object({
  vpceConfiguration: z
    .intersection(
      VPCEConfigurationSchema,
      z
        .any()
        .meta({
          description: 'An object that contains information about your VPC endpoint configuration.',
        }),
    )
    .exactOptional(),
})

export type UpdateVPCEConfigurationResult = z.infer<typeof UpdateVPCEConfigurationResultSchema>

export const UpdateVPCEConfigurationRequestSchema = z.object({
  arn: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to update.',
      }),
  ),
  vpceConfigurationName: z
    .intersection(
      VPCEConfigurationNameSchema,
      z
        .any()
        .meta({
          description:
            'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
        }),
    )
    .exactOptional(),
  vpceServiceName: z
    .intersection(
      VPCEServiceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
        }),
    )
    .exactOptional(),
  serviceDnsName: z
    .intersection(
      ServiceDnsNameSchema,
      z
        .any()
        .meta({
          description:
            'The DNS (domain) name used to connect to your private service in your VPC. The DNS name must not already be in use on the internet.',
        }),
    )
    .exactOptional(),
  vpceConfigurationDescription: z
    .intersection(
      VPCEConfigurationDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'An optional description that provides details about your VPC endpoint configuration.',
        }),
    )
    .exactOptional(),
})

export type UpdateVPCEConfigurationRequest = z.infer<typeof UpdateVPCEConfigurationRequestSchema>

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

export const postXAmzTargetDeviceFarm20150623CreateDevicePoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateDevicePool'),
  }),
  json: CreateDevicePoolRequestSchema,
  response: CreateDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateInstanceProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateInstanceProfile'),
  }),
  json: CreateInstanceProfileRequestSchema,
  response: CreateInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateNetworkProfile'),
  }),
  json: CreateNetworkProfileRequestSchema,
  response: CreateNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateProject'),
  }),
  json: CreateProjectRequestSchema,
  response: CreateProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateRemoteAccessSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateRemoteAccessSession'),
  }),
  json: CreateRemoteAccessSessionRequestSchema,
  response: CreateRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateTestGridProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateTestGridProject'),
  }),
  json: CreateTestGridProjectRequestSchema,
  response: CreateTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateTestGridUrlHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateTestGridUrl'),
  }),
  json: CreateTestGridUrlRequestSchema,
  response: CreateTestGridUrlResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateUploadHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateUpload'),
  }),
  json: CreateUploadRequestSchema,
  response: CreateUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateVPCEConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.CreateVPCEConfiguration'),
  }),
  json: CreateVPCEConfigurationRequestSchema,
  response: CreateVPCEConfigurationResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteDevicePoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteDevicePool'),
  }),
  json: DeleteDevicePoolRequestSchema,
  response: DeleteDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteInstanceProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteInstanceProfile'),
  }),
  json: DeleteInstanceProfileRequestSchema,
  response: DeleteInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteNetworkProfile'),
  }),
  json: DeleteNetworkProfileRequestSchema,
  response: DeleteNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteProject'),
  }),
  json: DeleteProjectRequestSchema,
  response: DeleteProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteRemoteAccessSession'),
  }),
  json: DeleteRemoteAccessSessionRequestSchema,
  response: DeleteRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteRun'),
  }),
  json: DeleteRunRequestSchema,
  response: DeleteRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteTestGridProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteTestGridProject'),
  }),
  json: DeleteTestGridProjectRequestSchema,
  response: DeleteTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteUploadHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteUpload'),
  }),
  json: DeleteUploadRequestSchema,
  response: DeleteUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteVPCEConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.DeleteVPCEConfiguration'),
  }),
  json: DeleteVPCEConfigurationRequestSchema,
  response: DeleteVPCEConfigurationResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetAccountSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetAccountSettings'),
  }),
  json: GetAccountSettingsRequestSchema,
  response: GetAccountSettingsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDeviceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetDevice'),
  }),
  json: GetDeviceRequestSchema,
  response: GetDeviceResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDeviceInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetDeviceInstance'),
  }),
  json: GetDeviceInstanceRequestSchema,
  response: GetDeviceInstanceResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDevicePoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetDevicePool'),
  }),
  json: GetDevicePoolRequestSchema,
  response: GetDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetDevicePoolCompatibility'),
  }),
  json: GetDevicePoolCompatibilityRequestSchema,
  response: GetDevicePoolCompatibilityResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetInstanceProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetInstanceProfile'),
  }),
  json: GetInstanceProfileRequestSchema,
  response: GetInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetJob'),
  }),
  json: GetJobRequestSchema,
  response: GetJobResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetNetworkProfile'),
  }),
  json: GetNetworkProfileRequestSchema,
  response: GetNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetOfferingStatusHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetOfferingStatus'),
  }),
  json: GetOfferingStatusRequestSchema,
  response: GetOfferingStatusResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetProject'),
  }),
  json: GetProjectRequestSchema,
  response: GetProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetRemoteAccessSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetRemoteAccessSession'),
  }),
  json: GetRemoteAccessSessionRequestSchema,
  response: GetRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetRun'),
  }),
  json: GetRunRequestSchema,
  response: GetRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetSuiteHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetSuite'),
  }),
  json: GetSuiteRequestSchema,
  response: GetSuiteResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetTestHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetTest'),
  }),
  json: GetTestRequestSchema,
  response: GetTestResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetTestGridProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetTestGridProject'),
  }),
  json: GetTestGridProjectRequestSchema,
  response: GetTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetTestGridSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetTestGridSession'),
  }),
  json: GetTestGridSessionRequestSchema,
  response: GetTestGridSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetUploadHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetUpload'),
  }),
  json: GetUploadRequestSchema,
  response: GetUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetVPCEConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.GetVPCEConfiguration'),
  }),
  json: GetVPCEConfigurationRequestSchema,
  response: GetVPCEConfigurationResultSchema,
})

export const postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.InstallToRemoteAccessSession'),
  }),
  json: InstallToRemoteAccessSessionRequestSchema,
  response: InstallToRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListArtifactsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListArtifacts'),
  }),
  json: ListArtifactsRequestSchema,
  response: ListArtifactsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListDeviceInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListDeviceInstances'),
  }),
  json: ListDeviceInstancesRequestSchema,
  response: ListDeviceInstancesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListDevicePoolsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListDevicePools'),
  }),
  json: ListDevicePoolsRequestSchema,
  response: ListDevicePoolsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListDevicesHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListDevices'),
  }),
  json: ListDevicesRequestSchema,
  response: ListDevicesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListInstanceProfilesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListInstanceProfiles'),
  }),
  json: ListInstanceProfilesRequestSchema,
  response: ListInstanceProfilesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListJobsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListJobs'),
  }),
  json: ListJobsRequestSchema,
  response: ListJobsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListNetworkProfilesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListNetworkProfiles'),
  }),
  json: ListNetworkProfilesRequestSchema,
  response: ListNetworkProfilesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListOfferingPromotionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListOfferingPromotions'),
  }),
  json: ListOfferingPromotionsRequestSchema,
  response: ListOfferingPromotionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListOfferingTransactionsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListOfferingTransactions'),
  }),
  json: ListOfferingTransactionsRequestSchema,
  response: ListOfferingTransactionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListOfferingsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListOfferings'),
  }),
  json: ListOfferingsRequestSchema,
  response: ListOfferingsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListProjectsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListProjects'),
  }),
  json: ListProjectsRequestSchema,
  response: ListProjectsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListRemoteAccessSessionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListRemoteAccessSessions'),
  }),
  json: ListRemoteAccessSessionsRequestSchema,
  response: ListRemoteAccessSessionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListRunsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListRuns'),
  }),
  json: ListRunsRequestSchema,
  response: ListRunsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListSamplesHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListSamples'),
  }),
  json: ListSamplesRequestSchema,
  response: ListSamplesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListSuitesHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListSuites'),
  }),
  json: ListSuitesRequestSchema,
  response: ListSuitesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridProjectsHandler = defineHandler({
  query: z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListTestGridProjects'),
  }),
  json: ListTestGridProjectsRequestSchema,
  response: ListTestGridProjectsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionActionsHandler = defineHandler({
  query: z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListTestGridSessionActions'),
  }),
  json: ListTestGridSessionActionsRequestSchema,
  response: ListTestGridSessionActionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsHandler = defineHandler({
  query: z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListTestGridSessionArtifacts'),
  }),
  json: ListTestGridSessionArtifactsRequestSchema,
  response: ListTestGridSessionArtifactsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionsHandler = defineHandler({
  query: z.object({ maxResult: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListTestGridSessions'),
  }),
  json: ListTestGridSessionsRequestSchema,
  response: ListTestGridSessionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListTests'),
  }),
  json: ListTestsRequestSchema,
  response: ListTestsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListUniqueProblemsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListUniqueProblems'),
  }),
  json: ListUniqueProblemsRequestSchema,
  response: ListUniqueProblemsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListUploadsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListUploads'),
  }),
  json: ListUploadsRequestSchema,
  response: ListUploadsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListVPCEConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ListVPCEConfigurations'),
  }),
  json: ListVPCEConfigurationsRequestSchema,
  response: ListVPCEConfigurationsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623PurchaseOfferingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.PurchaseOffering'),
  }),
  json: PurchaseOfferingRequestSchema,
  response: PurchaseOfferingResultSchema,
})

export const postXAmzTargetDeviceFarm20150623RenewOfferingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.RenewOffering'),
  }),
  json: RenewOfferingRequestSchema,
  response: RenewOfferingResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ScheduleRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.ScheduleRun'),
  }),
  json: ScheduleRunRequestSchema,
  response: ScheduleRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623StopJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.StopJob'),
  }),
  json: StopJobRequestSchema,
  response: StopJobResultSchema,
})

export const postXAmzTargetDeviceFarm20150623StopRemoteAccessSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.StopRemoteAccessSession'),
  }),
  json: StopRemoteAccessSessionRequestSchema,
  response: StopRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623StopRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.StopRun'),
  }),
  json: StopRunRequestSchema,
  response: StopRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetDeviceFarm20150623UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateDeviceInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateDeviceInstance'),
  }),
  json: UpdateDeviceInstanceRequestSchema,
  response: UpdateDeviceInstanceResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateDevicePoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateDevicePool'),
  }),
  json: UpdateDevicePoolRequestSchema,
  response: UpdateDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateInstanceProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateInstanceProfile'),
  }),
  json: UpdateInstanceProfileRequestSchema,
  response: UpdateInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateNetworkProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateNetworkProfile'),
  }),
  json: UpdateNetworkProfileRequestSchema,
  response: UpdateNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateProject'),
  }),
  json: UpdateProjectRequestSchema,
  response: UpdateProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateTestGridProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateTestGridProject'),
  }),
  json: UpdateTestGridProjectRequestSchema,
  response: UpdateTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateUploadHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateUpload'),
  }),
  json: UpdateUploadRequestSchema,
  response: UpdateUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateVPCEConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DeviceFarm_20150623.UpdateVPCEConfiguration'),
  }),
  json: UpdateVPCEConfigurationRequestSchema,
  response: UpdateVPCEConfigurationResultSchema,
})
