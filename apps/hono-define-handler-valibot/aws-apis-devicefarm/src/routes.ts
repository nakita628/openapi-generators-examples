import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.+/),
  v.minCodePoints(32),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const NameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type Name = v.InferOutput<typeof NameSchema>

export const MessageSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))

export type Message = v.InferOutput<typeof MessageSchema>

export const DevicePoolTypeSchema = v.picklist(['CURATED', 'PRIVATE'])

export type DevicePoolType = v.InferOutput<typeof DevicePoolTypeSchema>

export const DeviceAttributeSchema = v.picklist([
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

export type DeviceAttribute = v.InferOutput<typeof DeviceAttributeSchema>

export const RuleOperatorSchema = v.picklist([
  'EQUALS',
  'LESS_THAN',
  'LESS_THAN_OR_EQUALS',
  'GREATER_THAN',
  'GREATER_THAN_OR_EQUALS',
  'IN',
  'NOT_IN',
  'CONTAINS',
])

export type RuleOperator = v.InferOutput<typeof RuleOperatorSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const RuleSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.intersect([
        DeviceAttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The rule\'s stringified attribute. For example, specify the value as <code>"\\"abc\\""</code>.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>APPIUM_VERSION</dt> <dd> <p>The Appium version for the test.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model, such as Apple iPad Air 2 or Google Pixel.</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> </dl>',
          ),
        ),
      ]),
      operator: v.intersect([
        RuleOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies how Device Farm compares the rule's attribute to the value. For the operators that are supported by each attribute, see the attribute descriptions.",
          ),
        ),
      ]),
      value: v.intersect([StringSchema, v.pipe(v.any(), v.description("The rule's value."))]),
    }),
  ),
  v.description('Represents a condition for a device pool.'),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RulesSchema = v.array(RuleSchema)

export type Rules = v.InferOutput<typeof RulesSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DevicePoolSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The device pool's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The device pool's name."))]),
      description: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("The device pool's description.")),
      ]),
      type: v.intersect([
        DevicePoolTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The device pool's type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
          ),
        ),
      ]),
      rules: v.intersect([
        RulesSchema,
        v.pipe(v.any(), v.description("Information about the device pool's rules.")),
      ]),
      maxDevices: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a collection of device types.'),
)

export type DevicePool = v.InferOutput<typeof DevicePoolSchema>

export const CreateDevicePoolResultSchema = v.pipe(
  v.partial(
    v.object({
      devicePool: v.intersect([
        DevicePoolSchema,
        v.pipe(v.any(), v.description('The newly created device pool.')),
      ]),
    }),
  ),
  v.description('Represents the result of a create device pool request.'),
  v.metadata({ examples: [{ devicePool: {} }] }),
)

export type CreateDevicePoolResult = v.InferOutput<typeof CreateDevicePoolResultSchema>

export const CreateDevicePoolRequestSchema = v.pipe(
  v.object({
    projectArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the project for the device pool.')),
    ]),
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The device pool's name."))]),
    description: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("The device pool's description.")),
      ]),
    ),
    rules: v.intersect([RulesSchema, v.pipe(v.any(), v.description("The device pool's rules."))]),
    maxDevices: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the create device pool operation.'),
)

export type CreateDevicePoolRequest = v.InferOutput<typeof CreateDevicePoolRequestSchema>

export const ArgumentExceptionSchema = v.any()

export type ArgumentException = v.InferOutput<typeof ArgumentExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ServiceAccountExceptionSchema = v.any()

export type ServiceAccountException = v.InferOutput<typeof ServiceAccountExceptionSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const PackageIdsSchema = v.array(StringSchema)

export type PackageIds = v.InferOutput<typeof PackageIdsSchema>

export const InstanceProfileSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance profile.')),
      ]),
      packageCleanup: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
          ),
        ),
      ]),
      excludeAppPackagesFromCleanup: v.intersect([
        PackageIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of strings containing the list of app packages that should not be cleaned up from the device after a test run completes.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
          ),
        ),
      ]),
      rebootAfterUse: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the instance profile.')),
      ]),
      description: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The description of the instance profile.')),
      ]),
    }),
  ),
  v.description('Represents the instance profile.'),
)

export type InstanceProfile = v.InferOutput<typeof InstanceProfileSchema>

export const CreateInstanceProfileResultSchema = v.partial(
  v.object({
    instanceProfile: v.intersect([
      InstanceProfileSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your instance profile.'),
      ),
    ]),
  }),
)

export type CreateInstanceProfileResult = v.InferOutput<typeof CreateInstanceProfileResultSchema>

export const CreateInstanceProfileRequestSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of your instance profile.')),
  ]),
  description: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The description of your instance profile.')),
    ]),
  ),
  packageCleanup: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
        ),
      ),
    ]),
  ),
  excludeAppPackagesFromCleanup: v.optional(
    v.intersect([
      PackageIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
        ),
      ),
    ]),
  ),
  rebootAfterUse: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateInstanceProfileRequest = v.InferOutput<typeof CreateInstanceProfileRequestSchema>

export const NetworkProfileTypeSchema = v.picklist(['CURATED', 'PRIVATE'])

export type NetworkProfileType = v.InferOutput<typeof NetworkProfileTypeSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const PercentIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type PercentInteger = v.InferOutput<typeof PercentIntegerSchema>

export const NetworkProfileSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the network profile.')),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the network profile.')),
      ]),
      description: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The description of the network profile.')),
      ]),
      type: v.intersect([
        NetworkProfileTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of network profile. Valid values are listed here.'),
        ),
      ]),
      uplinkBandwidthBits: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
          ),
        ),
      ]),
      downlinkBandwidthBits: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
          ),
        ),
      ]),
      uplinkDelayMs: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
          ),
        ),
      ]),
      downlinkDelayMs: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
          ),
        ),
      ]),
      uplinkJitterMs: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
          ),
        ),
      ]),
      downlinkJitterMs: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
          ),
        ),
      ]),
      uplinkLossPercent: v.intersect([
        PercentIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
          ),
        ),
      ]),
      downlinkLossPercent: v.intersect([
        PercentIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Proportion of received packets that fail to arrive from 0 to 100 percent.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An array of settings that describes characteristics of a network profile.'),
)

export type NetworkProfile = v.InferOutput<typeof NetworkProfileSchema>

export const CreateNetworkProfileResultSchema = v.partial(
  v.object({
    networkProfile: v.intersect([
      NetworkProfileSchema,
      v.pipe(
        v.any(),
        v.description(
          'The network profile that is returned by the create network profile request.',
        ),
      ),
    ]),
  }),
)

export type CreateNetworkProfileResult = v.InferOutput<typeof CreateNetworkProfileResultSchema>

export const CreateNetworkProfileRequestSchema = v.object({
  projectArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the project for which you want to create a network profile.',
      ),
    ),
  ]),
  name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name for the new network profile.')),
  ]),
  description: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The description of the network profile.')),
    ]),
  ),
  type: v.optional(
    v.intersect([
      NetworkProfileTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of network profile to create. Valid values are listed here.'),
      ),
    ]),
  ),
  uplinkBandwidthBits: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        ),
      ),
    ]),
  ),
  downlinkBandwidthBits: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        ),
      ),
    ]),
  ),
  uplinkDelayMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  downlinkDelayMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  uplinkJitterMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  downlinkJitterMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  uplinkLossPercent: v.optional(
    v.intersect([
      PercentIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
        ),
      ),
    ]),
  ),
  downlinkLossPercent: v.optional(
    v.intersect([
      PercentIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Proportion of received packets that fail to arrive from 0 to 100 percent.'),
      ),
    ]),
  ),
})

export type CreateNetworkProfileRequest = v.InferOutput<typeof CreateNetworkProfileRequestSchema>

export const JobTimeoutMinutesSchema = v.pipe(v.number(), v.integer())

export type JobTimeoutMinutes = v.InferOutput<typeof JobTimeoutMinutesSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/^sg-[0-9a-fA-F]{8,}$/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const VpcSecurityGroupIdsSchema = v.pipe(
  v.array(SecurityGroupIdSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type VpcSecurityGroupIds = v.InferOutput<typeof VpcSecurityGroupIdsSchema>

export const SubnetIdSchema = v.pipe(
  v.string(),
  v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const VpcSubnetIdsSchema = v.pipe(v.array(SubnetIdSchema), v.minLength(1), v.maxLength(8))

export type VpcSubnetIds = v.InferOutput<typeof VpcSubnetIdsSchema>

export const NonEmptyStringSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const VpcConfigSchema = v.pipe(
  v.object({
    securityGroupIds: v.intersect([
      VpcSecurityGroupIdsSchema,
      v.pipe(
        v.any(),
        v.description('An array of one or more security groups IDs in your Amazon VPC.'),
      ),
    ]),
    subnetIds: v.intersect([
      VpcSubnetIdsSchema,
      v.pipe(v.any(), v.description('An array of one or more subnet IDs in your Amazon VPC.')),
    ]),
    vpcId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon VPC.')),
    ]),
  }),
  v.description(
    "Contains the VPC configuration data necessary to interface with AWS Device Farm's services.",
  ),
)

export type VpcConfig = v.InferOutput<typeof VpcConfigSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The project's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The project's name."))]),
      defaultJobTimeoutMinutes: v.intersect([
        JobTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default number of minutes (at the project level) a test run executes before it times out. The default value is 150 minutes.',
          ),
        ),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the project was created.')),
      ]),
      vpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description('The VPC security groups and subnets that are attached to a project.'),
        ),
      ]),
    }),
  ),
  v.description('Represents an operating-system neutral workspace for running and managing tests.'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const CreateProjectResultSchema = v.pipe(
  v.partial(
    v.object({
      project: v.intersect([
        ProjectSchema,
        v.pipe(v.any(), v.description('The newly created project.')),
      ]),
    }),
  ),
  v.description('Represents the result of a create project request.'),
  v.metadata({
    examples: [
      {
        project: {
          name: 'MyProject',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
          created: '1472660939.152',
        },
      },
    ],
  }),
)

export type CreateProjectResult = v.InferOutput<typeof CreateProjectResultSchema>

export const CreateProjectRequestSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The project's name."))]),
    defaultJobTimeoutMinutes: v.optional(
      v.intersect([
        JobTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the execution timeout value (in minutes) for a project. All test runs in this project use the specified execution timeout value unless overridden when scheduling a run.',
          ),
        ),
      ]),
    ),
    vpcConfig: v.optional(
      v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description('The VPC security groups and subnets that are attached to a project.'),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the create project operation.'),
)

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const TagOperationExceptionSchema = v.any()

export type TagOperationException = v.InferOutput<typeof TagOperationExceptionSchema>

export const ExecutionStatusSchema = v.picklist([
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

export type ExecutionStatus = v.InferOutput<typeof ExecutionStatusSchema>

export const ExecutionResultSchema = v.picklist([
  'PENDING',
  'PASSED',
  'WARNED',
  'FAILED',
  'SKIPPED',
  'ERRORED',
  'STOPPED',
])

export type ExecutionResult = v.InferOutput<typeof ExecutionResultSchema>

export const DeviceFormFactorSchema = v.picklist(['PHONE', 'TABLET'])

export type DeviceFormFactor = v.InferOutput<typeof DeviceFormFactorSchema>

export const DevicePlatformSchema = v.picklist(['ANDROID', 'IOS'])

export type DevicePlatform = v.InferOutput<typeof DevicePlatformSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const CPUSchema = v.pipe(
  v.partial(
    v.object({
      frequency: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The CPU's frequency.")),
      ]),
      architecture: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The CPU's architecture (for example, x86 or ARM).")),
      ]),
      clock: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The clock speed of the device's CPU, expressed in hertz (Hz). For example, a 1.2 GHz CPU is expressed as 1200000000.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the amount of CPU that an app is using on a physical device. Does not represent system-wide CPU usage.',
  ),
)

export type CPU = v.InferOutput<typeof CPUSchema>

export const ResolutionSchema = v.pipe(
  v.partial(
    v.object({
      width: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("The screen resolution's width, expressed in pixels.")),
      ]),
      height: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description("The screen resolution's height, expressed in pixels.")),
      ]),
    }),
  ),
  v.description(
    'Represents the screen resolution of a device in height and width, expressed in pixels.',
  ),
)

export type Resolution = v.InferOutput<typeof ResolutionSchema>

export const InstanceLabelsSchema = v.array(StringSchema)

export type InstanceLabels = v.InferOutput<typeof InstanceLabelsSchema>

export const InstanceStatusSchema = v.picklist([
  'IN_USE',
  'PREPARING',
  'AVAILABLE',
  'NOT_AVAILABLE',
])

export type InstanceStatus = v.InferOutput<typeof InstanceStatusSchema>

export const DeviceInstanceSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the device instance.')),
      ]),
      deviceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the device.')),
      ]),
      labels: v.intersect([
        InstanceLabelsSchema,
        v.pipe(v.any(), v.description('An array of strings that describe the device instance.')),
      ]),
      status: v.intersect([
        InstanceStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the device instance. Valid values are listed here.'),
        ),
      ]),
      udid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique device identifier for the device instance.')),
      ]),
      instanceProfile: v.intersect([
        InstanceProfileSchema,
        v.pipe(
          v.any(),
          v.description('A object that contains information about the instance profile.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the device instance.'),
)

export type DeviceInstance = v.InferOutput<typeof DeviceInstanceSchema>

export const DeviceInstancesSchema = v.array(DeviceInstanceSchema)

export type DeviceInstances = v.InferOutput<typeof DeviceInstancesSchema>

export const DeviceAvailabilitySchema = v.picklist([
  'TEMPORARY_NOT_AVAILABLE',
  'BUSY',
  'AVAILABLE',
  'HIGHLY_AVAILABLE',
])

export type DeviceAvailability = v.InferOutput<typeof DeviceAvailabilitySchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The device's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The device's display name."))]),
      manufacturer: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's manufacturer name.")),
      ]),
      model: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's model name.")),
      ]),
      modelId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's model ID.")),
      ]),
      formFactor: v.intersect([
        DeviceFormFactorSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The device's form factor.</p> <p>Allowed values include:</p> <ul> <li> <p>PHONE</p> </li> <li> <p>TABLET</p> </li> </ul>",
          ),
        ),
      ]),
      platform: v.intersect([
        DevicePlatformSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The device's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
          ),
        ),
      ]),
      os: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's operating system type.")),
      ]),
      cpu: v.intersect([
        CPUSchema,
        v.pipe(v.any(), v.description("Information about the device's CPU.")),
      ]),
      resolution: v.intersect([
        ResolutionSchema,
        v.pipe(v.any(), v.description('The resolution of the device.')),
      ]),
      heapSize: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description("The device's heap size, expressed in bytes.")),
      ]),
      memory: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description("The device's total memory size, expressed in bytes.")),
      ]),
      image: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's image name.")),
      ]),
      carrier: v.intersect([StringSchema, v.pipe(v.any(), v.description("The device's carrier."))]),
      radio: v.intersect([StringSchema, v.pipe(v.any(), v.description("The device's radio."))]),
      remoteAccessEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether remote access has been enabled for the specified device.',
          ),
        ),
      ]),
      remoteDebugEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This flag is set to <code>true</code> if remote debugging is enabled for the device.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
      fleetType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of fleet to which this device belongs. Possible values are PRIVATE and PUBLIC.',
          ),
        ),
      ]),
      fleetName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the fleet to which this device belongs.')),
      ]),
      instances: v.intersect([
        DeviceInstancesSchema,
        v.pipe(v.any(), v.description('The instances that belong to this device.')),
      ]),
      availability: v.intersect([
        DeviceAvailabilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates how likely a device is available for a test run. Currently available in the <a>ListDevices</a> and GetDevice API methods.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a device type that an app is tested against.'),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const HostAddressSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type HostAddress = v.InferOutput<typeof HostAddressSchema>

export const ClientIdSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const BillingMethodSchema = v.picklist(['METERED', 'UNMETERED'])

export type BillingMethod = v.InferOutput<typeof BillingMethodSchema>

export const DeviceMinutesSchema = v.pipe(
  v.partial(
    v.object({
      total: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, represents the total minutes used by the resource to run tests.',
          ),
        ),
      ]),
      metered: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, represents only the sum of metered minutes used by the resource to run tests.',
          ),
        ),
      ]),
      unmetered: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'When specified, represents only the sum of unmetered minutes used by the resource to run tests.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the total (metered or unmetered) minutes used by the resource to run tests. Contains the sum of minutes consumed by all children.',
  ),
)

export type DeviceMinutes = v.InferOutput<typeof DeviceMinutesSchema>

export const InteractionModeSchema = v.picklist(['INTERACTIVE', 'NO_VIDEO', 'VIDEO_ONLY'])

export type InteractionMode = v.InferOutput<typeof InteractionModeSchema>

export const SkipAppResignSchema = v.boolean()

export type SkipAppResign = v.InferOutput<typeof SkipAppResignSchema>

export const RemoteAccessSessionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the remote access session.'),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the remote access session.')),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the remote access session was created.')),
      ]),
      status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PENDING_CONCURRENCY.</p> </li> <li> <p>PENDING_DEVICE.</p> </li> <li> <p>PROCESSING.</p> </li> <li> <p>SCHEDULING.</p> </li> <li> <p>PREPARING.</p> </li> <li> <p>RUNNING.</p> </li> <li> <p>COMPLETED.</p> </li> <li> <p>STOPPING.</p> </li> </ul>',
          ),
        ),
      ]),
      result: v.intersect([
        ExecutionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The result of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PASSED.</p> </li> <li> <p>WARNED.</p> </li> <li> <p>FAILED.</p> </li> <li> <p>SKIPPED.</p> </li> <li> <p>ERRORED.</p> </li> <li> <p>STOPPED.</p> </li> </ul>',
          ),
        ),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('A message about the remote access session.')),
      ]),
      started: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the remote access session was started.')),
      ]),
      stopped: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time the remote access session was stopped.')),
      ]),
      device: v.intersect([
        DeviceSchema,
        v.pipe(
          v.any(),
          v.description('The device (phone or tablet) used in the remote access session.'),
        ),
      ]),
      instanceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the instance.')),
      ]),
      remoteDebugEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This flag is set to <code>true</code> if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
      remoteRecordEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This flag is set to <code>true</code> if remote recording is enabled for the remote access session.',
          ),
        ),
      ]),
      remoteRecordAppArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The ARN for the app to be recorded in the remote access session.'),
        ),
      ]),
      hostAddress: v.intersect([
        HostAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>IP address of the EC2 host where you need to connect to remotely debug devices. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
      clientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Unique identifier of your client for the remote access session. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
      billingMethod: v.intersect([
        BillingMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The billing method of the remote access session. Possible values include <code>METERED</code> or <code>UNMETERED</code>. For more information about metered devices, see <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome-terminology">AWS Device Farm terminology</a>.',
          ),
        ),
      ]),
      deviceMinutes: v.intersect([
        DeviceMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of minutes a device is used in a remote access session (including setup and teardown minutes).',
          ),
        ),
      ]),
      endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The endpoint for the remote access sesssion.')),
      ]),
      deviceUdid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Unique device identifier for the remote device. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
      interactionMode: v.intersect([
        InteractionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
          ),
        ),
      ]),
      skipAppResign: v.intersect([
        SkipAppResignSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          ),
        ),
      ]),
      vpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description('The VPC security groups and subnets that are attached to a project.'),
        ),
      ]),
    }),
  ),
  v.description('Represents information about the remote access session.'),
)

export type RemoteAccessSession = v.InferOutput<typeof RemoteAccessSessionSchema>

export const CreateRemoteAccessSessionResultSchema = v.pipe(
  v.partial(
    v.object({
      remoteAccessSession: v.intersect([
        RemoteAccessSessionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that describes the remote access session when the request to create a remote access session is sent.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the server response from a request to create a remote access session.'),
  v.metadata({ examples: [{ remoteAccessSession: {} }] }),
)

export type CreateRemoteAccessSessionResult = v.InferOutput<
  typeof CreateRemoteAccessSessionResultSchema
>

export const SshPublicKeySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8192))

export type SshPublicKey = v.InferOutput<typeof SshPublicKeySchema>

export const AmazonResourceNamesSchema = v.array(AmazonResourceNameSchema)

export type AmazonResourceNames = v.InferOutput<typeof AmazonResourceNamesSchema>

export const CreateRemoteAccessSessionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      billingMethod: v.intersect([
        BillingMethodSchema,
        v.pipe(v.any(), v.description('The billing method for the remote access session.')),
      ]),
      vpceConfigurationArns: v.intersect([
        AmazonResourceNamesSchema,
        v.pipe(
          v.any(),
          v.description('An array of ARNs included in the VPC endpoint configuration.'),
        ),
      ]),
    }),
  ),
  v.description('Configuration settings for a remote access session, including billing method.'),
)

export type CreateRemoteAccessSessionConfiguration = v.InferOutput<
  typeof CreateRemoteAccessSessionConfigurationSchema
>

export const CreateRemoteAccessSessionRequestSchema = v.pipe(
  v.object({
    projectArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the project for which you want to create a remote access session.',
        ),
      ),
    ]),
    deviceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the device for which you want to create a remote access session.',
        ),
      ),
    ]),
    instanceArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the device instance for which you want to create a remote access session.',
          ),
        ),
      ]),
    ),
    sshPublicKey: v.optional(
      v.intersect([
        SshPublicKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Ignored. The public key of the <code>ssh</code> key pair you want to use for connecting to remote devices in your remote debugging session. This key is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
    ),
    remoteDebugEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set to <code>true</code> if you want to access devices remotely for debugging in your remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
    ),
    remoteRecordEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to enable remote recording for the remote access session.',
          ),
        ),
      ]),
    ),
    remoteRecordAppArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the app to be recorded in the remote access session.',
          ),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the remote access session to create.')),
      ]),
    ),
    clientId: v.optional(
      v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Unique identifier for the client. If you want access to multiple devices on the same client, you should pass the same <code>clientId</code> value in each call to <code>CreateRemoteAccessSession</code>. This identifier is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
          ),
        ),
      ]),
    ),
    configuration: v.optional(
      v.intersect([
        CreateRemoteAccessSessionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration information for the remote access session request.'),
        ),
      ]),
    ),
    interactionMode: v.optional(
      v.intersect([
        InteractionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    skipAppResign: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information on how Device Farm modifies your uploads during tests, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Creates and submits a request to start a remote access session.'),
)

export type CreateRemoteAccessSessionRequest = v.InferOutput<
  typeof CreateRemoteAccessSessionRequestSchema
>

export const DeviceFarmArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:devicefarm:.+/),
  v.minCodePoints(32),
  v.maxCodePoints(1011),
)

export type DeviceFarmArn = v.InferOutput<typeof DeviceFarmArnSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const SubnetIdsSchema = v.pipe(v.array(NonEmptyStringSchema), v.minLength(1), v.maxLength(8))

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const TestGridVpcConfigSchema = v.pipe(
  v.object({
    securityGroupIds: v.intersect([
      SecurityGroupIdsSchema,
      v.pipe(v.any(), v.description('A list of VPC security group IDs in your Amazon VPC.')),
    ]),
    subnetIds: v.intersect([
      SubnetIdsSchema,
      v.pipe(v.any(), v.description('A list of VPC subnet IDs in your Amazon VPC.')),
    ]),
    vpcId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon VPC.')),
    ]),
  }),
  v.description('The VPC security groups and subnets that are attached to a project.'),
)

export type TestGridVpcConfig = v.InferOutput<typeof TestGridVpcConfigSchema>

export const TestGridProjectSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        DeviceFarmArnSchema,
        v.pipe(v.any(), v.description('The ARN for the project.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A human-readable name for the project.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A human-readable description for the project.')),
      ]),
      vpcConfig: v.intersect([
        TestGridVpcConfigSchema,
        v.pipe(
          v.any(),
          v.description('The VPC security groups and subnets that are attached to a project.'),
        ),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the project was created.')),
      ]),
    }),
  ),
  v.description('A Selenium testing project. Projects are used to collect and collate sessions.'),
)

export type TestGridProject = v.InferOutput<typeof TestGridProjectSchema>

export const CreateTestGridProjectResultSchema = v.partial(
  v.object({
    testGridProject: v.intersect([
      TestGridProjectSchema,
      v.pipe(v.any(), v.description('ARN of the Selenium testing project that was created.')),
    ]),
  }),
)

export type CreateTestGridProjectResult = v.InferOutput<typeof CreateTestGridProjectResultSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ResourceDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ResourceDescription = v.InferOutput<typeof ResourceDescriptionSchema>

export const CreateTestGridProjectRequestSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('Human-readable name of the Selenium testing project.')),
  ]),
  description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Human-readable description of the project.')),
    ]),
  ),
  vpcConfig: v.optional(
    v.intersect([
      TestGridVpcConfigSchema,
      v.pipe(
        v.any(),
        v.description('The VPC security groups and subnets that are attached to a project.'),
      ),
    ]),
  ),
})

export type CreateTestGridProjectRequest = v.InferOutput<typeof CreateTestGridProjectRequestSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const SensitiveStringSchema = v.string()

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const CreateTestGridUrlResultSchema = v.partial(
  v.object({
    url: v.intersect([
      SensitiveStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A signed URL, expiring in <a>CreateTestGridUrlRequest$expiresInSeconds</a> seconds, to be passed to a <code>RemoteWebDriver</code>. ',
        ),
      ),
    ]),
    expires: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds the URL from <a>CreateTestGridUrlResult$url</a> stays active.',
        ),
      ),
    ]),
  }),
)

export type CreateTestGridUrlResult = v.InferOutput<typeof CreateTestGridUrlResultSchema>

export const TestGridUrlExpiresInSecondsInputSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(86400),
)

export type TestGridUrlExpiresInSecondsInput = v.InferOutput<
  typeof TestGridUrlExpiresInSecondsInputSchema
>

export const CreateTestGridUrlRequestSchema = v.object({
  projectArn: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'ARN (from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>) to associate with the short-term URL. ',
      ),
    ),
  ]),
  expiresInSeconds: v.intersect([
    TestGridUrlExpiresInSecondsInputSchema,
    v.pipe(v.any(), v.description('Lifetime, in seconds, of the URL.')),
  ]),
})

export type CreateTestGridUrlRequest = v.InferOutput<typeof CreateTestGridUrlRequestSchema>

export const UploadTypeSchema = v.picklist([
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

export type UploadType = v.InferOutput<typeof UploadTypeSchema>

export const UploadStatusSchema = v.picklist(['INITIALIZED', 'PROCESSING', 'SUCCEEDED', 'FAILED'])

export type UploadStatus = v.InferOutput<typeof UploadStatusSchema>

export const SensitiveURLSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type SensitiveURL = v.InferOutput<typeof SensitiveURLSchema>

export const MetadataSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8192))

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const ContentTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const UploadCategorySchema = v.picklist(['CURATED', 'PRIVATE'])

export type UploadCategory = v.InferOutput<typeof UploadCategorySchema>

export const UploadSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The upload's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The upload's file name."))]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the upload was created.')),
      ]),
      type: v.intersect([
        UploadTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The upload's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>",
          ),
        ),
      ]),
      status: v.intersect([
        UploadStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The upload's status.</p> <p>Must be one of the following values:</p> <ul> <li> <p>FAILED</p> </li> <li> <p>INITIALIZED</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SUCCEEDED</p> </li> </ul>",
          ),
        ),
      ]),
      url: v.intersect([
        SensitiveURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The presigned Amazon S3 URL that was used to store a file using a PUT request.',
          ),
        ),
      ]),
      metadata: v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            "The upload's metadata. For example, for Android, this contains information that is parsed from the manifest and is displayed in the AWS Device Farm console after the associated app is uploaded.",
          ),
        ),
      ]),
      contentType: v.intersect([
        ContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The upload's content type (for example, <code>application/octet-stream</code>).",
          ),
        ),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("A message about the upload's result.")),
      ]),
      category: v.intersect([
        UploadCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The upload's category. Allowed values include:</p> <ul> <li> <p>CURATED: An upload managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: An upload managed by the AWS Device Farm customer.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('An app or a set of one or more tests to upload or that have been uploaded.'),
)

export type Upload = v.InferOutput<typeof UploadSchema>

export const CreateUploadResultSchema = v.pipe(
  v.partial(
    v.object({
      upload: v.intersect([
        UploadSchema,
        v.pipe(v.any(), v.description('The newly created upload.')),
      ]),
    }),
  ),
  v.description('Represents the result of a create upload request.'),
  v.metadata({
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
  }),
)

export type CreateUploadResult = v.InferOutput<typeof CreateUploadResultSchema>

export const CreateUploadRequestSchema = v.pipe(
  v.object({
    projectArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the project for the upload.')),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The upload's file name. The name should not contain any forward slashes (<code>/</code>). If you are uploading an iOS app, the file name must end with the <code>.ipa</code> extension. If you are uploading an Android app, the file name must end with the <code>.apk</code> extension. For all others, the file name must end with the <code>.zip</code> file extension.",
        ),
      ),
    ]),
    type: v.intersect([
      UploadTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The upload's upload type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul> <p> If you call <code>CreateUpload</code> with <code>WEB_APP</code> specified, AWS Device Farm throws an <code>ArgumentException</code> error.</p>",
        ),
      ),
    ]),
    contentType: v.optional(
      v.intersect([
        ContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The upload's content type (for example, <code>application/octet-stream</code>).",
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the create upload operation.'),
)

export type CreateUploadRequest = v.InferOutput<typeof CreateUploadRequestSchema>

export const VPCEConfigurationNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type VPCEConfigurationName = v.InferOutput<typeof VPCEConfigurationNameSchema>

export const VPCEServiceNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type VPCEServiceName = v.InferOutput<typeof VPCEServiceNameSchema>

export const ServiceDnsNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type ServiceDnsName = v.InferOutput<typeof ServiceDnsNameSchema>

export const VPCEConfigurationDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type VPCEConfigurationDescription = v.InferOutput<typeof VPCEConfigurationDescriptionSchema>

export const VPCEConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the VPC endpoint configuration.'),
        ),
      ]),
      vpceConfigurationName: v.intersect([
        VPCEConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
          ),
        ),
      ]),
      vpceServiceName: v.intersect([
        VPCEServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
          ),
        ),
      ]),
      serviceDnsName: v.intersect([
        ServiceDnsNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DNS name that maps to the private IP address of the service you want to access.',
          ),
        ),
      ]),
      vpceConfigurationDescription: v.intersect([
        VPCEConfigurationDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional description that provides details about your VPC endpoint configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents an Amazon Virtual Private Cloud (VPC) endpoint configuration.'),
)

export type VPCEConfiguration = v.InferOutput<typeof VPCEConfigurationSchema>

export const CreateVPCEConfigurationResultSchema = v.partial(
  v.object({
    vpceConfiguration: v.intersect([
      VPCEConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your VPC endpoint configuration.'),
      ),
    ]),
  }),
)

export type CreateVPCEConfigurationResult = v.InferOutput<
  typeof CreateVPCEConfigurationResultSchema
>

export const CreateVPCEConfigurationRequestSchema = v.object({
  vpceConfigurationName: v.intersect([
    VPCEConfigurationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The friendly name you give to your VPC endpoint configuration, to manage your configurations more easily.',
      ),
    ),
  ]),
  vpceServiceName: v.intersect([
    VPCEServiceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
      ),
    ),
  ]),
  serviceDnsName: v.intersect([
    ServiceDnsNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DNS name of the service running in your VPC that you want Device Farm to test.',
      ),
    ),
  ]),
  vpceConfigurationDescription: v.optional(
    v.intersect([
      VPCEConfigurationDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional description that provides details about your VPC endpoint configuration.',
        ),
      ),
    ]),
  ),
})

export type CreateVPCEConfigurationRequest = v.InferOutput<
  typeof CreateVPCEConfigurationRequestSchema
>

export const DeleteDevicePoolResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the result of a delete device pool request.'),
  v.metadata({ examples: [{}] }),
)

export type DeleteDevicePoolResult = v.InferOutput<typeof DeleteDevicePoolResultSchema>

export const DeleteDevicePoolRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the Amazon Resource Name (ARN) of the Device Farm device pool to delete.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to the delete device pool operation.'),
)

export type DeleteDevicePoolRequest = v.InferOutput<typeof DeleteDevicePoolRequestSchema>

export const DeleteInstanceProfileResultSchema = v.partial(v.object({}))

export type DeleteInstanceProfileResult = v.InferOutput<typeof DeleteInstanceProfileResultSchema>

export const DeleteInstanceProfileRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the instance profile you are requesting to delete.',
      ),
    ),
  ]),
})

export type DeleteInstanceProfileRequest = v.InferOutput<typeof DeleteInstanceProfileRequestSchema>

export const DeleteNetworkProfileResultSchema = v.partial(v.object({}))

export type DeleteNetworkProfileResult = v.InferOutput<typeof DeleteNetworkProfileResultSchema>

export const DeleteNetworkProfileRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The ARN of the network profile to delete.')),
  ]),
})

export type DeleteNetworkProfileRequest = v.InferOutput<typeof DeleteNetworkProfileRequestSchema>

export const DeleteProjectResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the result of a delete project request.'),
  v.metadata({ examples: [{}] }),
)

export type DeleteProjectResult = v.InferOutput<typeof DeleteProjectResultSchema>

export const DeleteProjectRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the Amazon Resource Name (ARN) of the Device Farm project to delete.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to the delete project operation.'),
)

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DeleteRemoteAccessSessionResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The response from the server when a request is made to delete the remote access session.',
  ),
  v.metadata({ examples: [{}] }),
)

export type DeleteRemoteAccessSessionResult = v.InferOutput<
  typeof DeleteRemoteAccessSessionResultSchema
>

export const DeleteRemoteAccessSessionRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the session for which you want to delete remote access.',
        ),
      ),
    ]),
  }),
  v.description('Represents the request to delete the specified remote access session.'),
)

export type DeleteRemoteAccessSessionRequest = v.InferOutput<
  typeof DeleteRemoteAccessSessionRequestSchema
>

export const DeleteRunResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the result of a delete run request.'),
  v.metadata({ examples: [{}] }),
)

export type DeleteRunResult = v.InferOutput<typeof DeleteRunResultSchema>

export const DeleteRunRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the run to delete.')),
    ]),
  }),
  v.description('Represents a request to the delete run operation.'),
)

export type DeleteRunRequest = v.InferOutput<typeof DeleteRunRequestSchema>

export const DeleteTestGridProjectResultSchema = v.partial(v.object({}))

export type DeleteTestGridProjectResult = v.InferOutput<typeof DeleteTestGridProjectResultSchema>

export const DeleteTestGridProjectRequestSchema = v.object({
  projectArn: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the project to delete, from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
      ),
    ),
  ]),
})

export type DeleteTestGridProjectRequest = v.InferOutput<typeof DeleteTestGridProjectRequestSchema>

export const CannotDeleteExceptionSchema = v.any()

export type CannotDeleteException = v.InferOutput<typeof CannotDeleteExceptionSchema>

export const DeleteUploadResultSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the result of a delete upload request.'),
  v.metadata({ examples: [{}] }),
)

export type DeleteUploadResult = v.InferOutput<typeof DeleteUploadResultSchema>

export const DeleteUploadRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the Amazon Resource Name (ARN) of the Device Farm upload to delete.',
        ),
      ),
    ]),
  }),
  v.description('Represents a request to the delete upload operation.'),
)

export type DeleteUploadRequest = v.InferOutput<typeof DeleteUploadRequestSchema>

export const DeleteVPCEConfigurationResultSchema = v.partial(v.object({}))

export type DeleteVPCEConfigurationResult = v.InferOutput<
  typeof DeleteVPCEConfigurationResultSchema
>

export const DeleteVPCEConfigurationRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to delete.',
      ),
    ),
  ]),
})

export type DeleteVPCEConfigurationRequest = v.InferOutput<
  typeof DeleteVPCEConfigurationRequestSchema
>

export const InvalidOperationExceptionSchema = v.any()

export type InvalidOperationException = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const AWSAccountNumberSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(16))

export type AWSAccountNumber = v.InferOutput<typeof AWSAccountNumberSchema>

export const PurchasedDevicesMapSchema = v.record(v.string(), IntegerSchema)

export type PurchasedDevicesMap = v.InferOutput<typeof PurchasedDevicesMapSchema>

export const TrialMinutesSchema = v.pipe(
  v.partial(
    v.object({
      total: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The total number of free trial minutes that the account started with.'),
        ),
      ]),
      remaining: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The number of free trial minutes remaining in the account.'),
        ),
      ]),
    }),
  ),
  v.description('Represents information about free trial device minutes for an AWS account.'),
)

export type TrialMinutes = v.InferOutput<typeof TrialMinutesSchema>

export const MaxSlotMapSchema = v.record(v.string(), IntegerSchema)

export type MaxSlotMap = v.InferOutput<typeof MaxSlotMapSchema>

export const AccountSettingsSchema = v.pipe(
  v.partial(
    v.object({
      awsAccountNumber: v.intersect([
        AWSAccountNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS account number specified in the <code>AccountSettings</code> container.',
          ),
        ),
      ]),
      unmeteredDevices: v.intersect([
        PurchasedDevicesMapSchema,
        v.pipe(
          v.any(),
          v.description('Returns the unmetered devices you have purchased or want to purchase.'),
        ),
      ]),
      unmeteredRemoteAccessDevices: v.intersect([
        PurchasedDevicesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns the unmetered remote access devices you have purchased or want to purchase.',
          ),
        ),
      ]),
      maxJobTimeoutMinutes: v.intersect([
        JobTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of minutes a test run executes before it times out.'),
        ),
      ]),
      trialMinutes: v.intersect([
        TrialMinutesSchema,
        v.pipe(
          v.any(),
          v.description("Information about an AWS account's usage of free trial device minutes."),
        ),
      ]),
      maxSlots: v.intersect([
        MaxSlotMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of device slots that the AWS account can purchase. Each maximum is expressed as an <code>offering-id:number</code> pair, where the <code>offering-id</code> represents one of the IDs returned by the <code>ListOfferings</code> command.',
          ),
        ),
      ]),
      defaultJobTimeoutMinutes: v.intersect([
        JobTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default number of minutes (at the account level) a test run executes before it times out. The default value is 150 minutes.',
          ),
        ),
      ]),
      skipAppResign: v.intersect([
        SkipAppResignSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for account-level settings in AWS Device Farm.'),
)

export type AccountSettings = v.InferOutput<typeof AccountSettingsSchema>

export const GetAccountSettingsResultSchema = v.pipe(
  v.partial(
    v.object({
      accountSettings: v.intersect([
        AccountSettingsSchema,
        v.pipe(v.any(), v.description('The account settings.')),
      ]),
    }),
  ),
  v.description(
    'Represents the account settings return values from the <code>GetAccountSettings</code> request.',
  ),
  v.metadata({
    examples: [
      {
        accountSettings: {
          awsAccountNumber: '123456789101',
          unmeteredDevices: { ANDROID: 1, IOS: 2 },
        },
      },
    ],
  }),
)

export type GetAccountSettingsResult = v.InferOutput<typeof GetAccountSettingsResultSchema>

export const GetAccountSettingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the request sent to retrieve the account settings.'),
)

export type GetAccountSettingsRequest = v.InferOutput<typeof GetAccountSettingsRequestSchema>

export const GetDeviceResultSchema = v.pipe(
  v.partial(
    v.object({
      device: v.intersect([
        DeviceSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains information about the requested device.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a get device request.'),
  v.metadata({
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
  }),
)

export type GetDeviceResult = v.InferOutput<typeof GetDeviceResultSchema>

export const GetDeviceRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The device type's ARN.")),
    ]),
  }),
  v.description('Represents a request to the get device request.'),
)

export type GetDeviceRequest = v.InferOutput<typeof GetDeviceRequestSchema>

export const GetDeviceInstanceResultSchema = v.partial(
  v.object({
    deviceInstance: v.intersect([
      DeviceInstanceSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your device instance.'),
      ),
    ]),
  }),
)

export type GetDeviceInstanceResult = v.InferOutput<typeof GetDeviceInstanceResultSchema>

export const GetDeviceInstanceRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Amazon Resource Name (ARN) of the instance you're requesting information about.",
      ),
    ),
  ]),
})

export type GetDeviceInstanceRequest = v.InferOutput<typeof GetDeviceInstanceRequestSchema>

export const GetDevicePoolResultSchema = v.pipe(
  v.partial(
    v.object({
      devicePool: v.intersect([
        DevicePoolSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains information about the requested device pool.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a get device pool request.'),
  v.metadata({ examples: [{ devicePool: {} }] }),
)

export type GetDevicePoolResult = v.InferOutput<typeof GetDevicePoolResultSchema>

export const GetDevicePoolRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The device pool's ARN.")),
    ]),
  }),
  v.description('Represents a request to the get device pool operation.'),
)

export type GetDevicePoolRequest = v.InferOutput<typeof GetDevicePoolRequestSchema>

export const IncompatibilityMessageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('A message about the incompatibility.')),
      ]),
      type: v.intersect([
        DeviceAttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of incompatibility.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN</p> </li> <li> <p>FORM_FACTOR (for example, phone or tablet)</p> </li> <li> <p>MANUFACTURER</p> </li> <li> <p>PLATFORM (for example, Android or iOS)</p> </li> <li> <p>REMOTE_ACCESS_ENABLED</p> </li> <li> <p>APPIUM_VERSION</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents information about incompatibility.'),
)

export type IncompatibilityMessage = v.InferOutput<typeof IncompatibilityMessageSchema>

export const IncompatibilityMessagesSchema = v.array(IncompatibilityMessageSchema)

export type IncompatibilityMessages = v.InferOutput<typeof IncompatibilityMessagesSchema>

export const DevicePoolCompatibilityResultSchema = v.pipe(
  v.partial(
    v.object({
      device: v.intersect([
        DeviceSchema,
        v.pipe(v.any(), v.description('The device (phone or tablet) to return information about.')),
      ]),
      compatible: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the result was compatible with the device pool.')),
      ]),
      incompatibilityMessages: v.intersect([
        IncompatibilityMessagesSchema,
        v.pipe(v.any(), v.description('Information about the compatibility.')),
      ]),
    }),
  ),
  v.description('Represents a device pool compatibility result.'),
)

export type DevicePoolCompatibilityResult = v.InferOutput<
  typeof DevicePoolCompatibilityResultSchema
>

export const DevicePoolCompatibilityResultsSchema = v.array(DevicePoolCompatibilityResultSchema)

export type DevicePoolCompatibilityResults = v.InferOutput<
  typeof DevicePoolCompatibilityResultsSchema
>

export const GetDevicePoolCompatibilityResultSchema = v.pipe(
  v.partial(
    v.object({
      compatibleDevices: v.intersect([
        DevicePoolCompatibilityResultsSchema,
        v.pipe(v.any(), v.description('Information about compatible devices.')),
      ]),
      incompatibleDevices: v.intersect([
        DevicePoolCompatibilityResultsSchema,
        v.pipe(v.any(), v.description('Information about incompatible devices.')),
      ]),
    }),
  ),
  v.description('Represents the result of describe device pool compatibility request.'),
  v.metadata({ examples: [{ compatibleDevices: [], incompatibleDevices: [] }] }),
)

export type GetDevicePoolCompatibilityResult = v.InferOutput<
  typeof GetDevicePoolCompatibilityResultSchema
>

export const TestTypeSchema = v.picklist([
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

export type TestType = v.InferOutput<typeof TestTypeSchema>

export const FilterSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(8192))

export type Filter = v.InferOutput<typeof FilterSchema>

export const TestParametersSchema = v.record(v.string(), StringSchema)

export type TestParameters = v.InferOutput<typeof TestParametersSchema>

export const ScheduleRunTestSchema = v.pipe(
  v.object({
    type: v.intersect([
      TestTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
        ),
      ),
    ]),
    testPackageArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the uploaded test to be run.')),
      ]),
    ),
    testSpecArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the YAML-formatted test specification.')),
      ]),
    ),
    filter: v.optional(
      v.intersect([FilterSchema, v.pipe(v.any(), v.description("The test's filter."))]),
    ),
    parameters: v.optional(
      v.intersect([
        TestParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The test's parameters, such as test framework parameters and fixture settings. Parameters are represented by name-value pairs of strings.</p> <p>For all tests:</p> <ul> <li> <p> <code>app_performance_monitoring</code>: Performance monitoring is enabled by default. Set this parameter to false to disable it.</p> </li> </ul> <p>For Calabash tests:</p> <ul> <li> <p>profile: A cucumber profile (for example, <code>my_profile_name</code>).</p> </li> <li> <p>tags: You can limit execution to features or scenarios that have (or don't have) certain tags (for example, @smoke or @smoke,~@wip).</p> </li> </ul> <p>For Appium tests (all types):</p> <ul> <li> <p>appium_version: The Appium version. Currently supported values are 1.6.5 (and later), latest, and default.</p> <ul> <li> <p>latest runs the latest Appium version supported by Device Farm (1.9.1).</p> </li> <li> <p>For default, Device Farm selects a compatible version of Appium for the device. The current behavior is to run 1.7.2 on Android devices and iOS 9 and earlier and 1.7.2 for iOS 10 and later.</p> </li> <li> <p>This behavior is subject to change.</p> </li> </ul> </li> </ul> <p>For fuzz tests (Android only):</p> <ul> <li> <p>event_count: The number of events, between 1 and 10000, that the UI fuzz test should perform.</p> </li> <li> <p>throttle: The time, in ms, between 0 and 1000, that the UI fuzz test should wait between events.</p> </li> <li> <p>seed: A seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.</p> </li> </ul> <p>For Explorer tests:</p> <ul> <li> <p>username: A user name to use if the Explorer encounters a login form. If not supplied, no user name is inserted.</p> </li> <li> <p>password: A password to use if the Explorer encounters a login form. If not supplied, no password is inserted.</p> </li> </ul> <p>For Instrumentation:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul> <p>For XCTest and XCTestUI:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test class: <code>LoginTests</code> </p> </li> <li> <p>Running a multiple test classes: <code>LoginTests,SmokeTests</code> </p> </li> <li> <p>Running a single test: <code>LoginTests/testValid</code> </p> </li> <li> <p>Running multiple tests: <code>LoginTests/testValid,LoginTests/testInvalid</code> </p> </li> </ul> </li> </ul> <p>For UIAutomator:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents test settings. This data structure is passed in as the test parameter to ScheduleRun. For an example of the JSON request syntax, see <a>ScheduleRun</a>.',
  ),
)

export type ScheduleRunTest = v.InferOutput<typeof ScheduleRunTestSchema>

export const LocationSchema = v.pipe(
  v.object({
    latitude: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The latitude.'))]),
    longitude: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The longitude.'))]),
  }),
  v.description(
    '<p>Represents a latitude and longitude pair, expressed in geographic coordinate system degrees (for example, 47.6204, -122.3491).</p> <p>Elevation is currently not supported.</p>',
  ),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const IosPathsSchema = v.array(StringSchema)

export type IosPaths = v.InferOutput<typeof IosPathsSchema>

export const AndroidPathsSchema = v.array(StringSchema)

export type AndroidPaths = v.InferOutput<typeof AndroidPathsSchema>

export const DeviceHostPathsSchema = v.array(StringSchema)

export type DeviceHostPaths = v.InferOutput<typeof DeviceHostPathsSchema>

export const CustomerArtifactPathsSchema = v.pipe(
  v.partial(
    v.object({
      iosPaths: v.intersect([
        IosPathsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Comma-separated list of paths on the iOS device where the artifacts generated by the customer's tests are pulled from.",
          ),
        ),
      ]),
      androidPaths: v.intersect([
        AndroidPathsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Comma-separated list of paths on the Android device where the artifacts generated by the customer's tests are pulled from.",
          ),
        ),
      ]),
      deviceHostPaths: v.intersect([
        DeviceHostPathsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Comma-separated list of paths in the test execution environment where the artifacts generated by the customer's tests are pulled from.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>A JSON object that specifies the paths where the artifacts generated by the customer's tests, on the device or in the test environment, are pulled from.</p> <p>Specify <code>deviceHostPaths</code> and optionally specify either <code>iosPaths</code> or <code>androidPaths</code>.</p> <p>For web app tests, you can specify both <code>iosPaths</code> and <code>androidPaths</code>.</p>",
  ),
)

export type CustomerArtifactPaths = v.InferOutput<typeof CustomerArtifactPathsSchema>

export const RadiosSchema = v.pipe(
  v.partial(
    v.object({
      wifi: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('True if Wi-Fi is enabled at the beginning of the test. Otherwise, false.'),
        ),
      ]),
      bluetooth: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if Bluetooth is enabled at the beginning of the test. Otherwise, false.',
          ),
        ),
      ]),
      nfc: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('True if NFC is enabled at the beginning of the test. Otherwise, false.'),
        ),
      ]),
      gps: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('True if GPS is enabled at the beginning of the test. Otherwise, false.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the set of radios and their states on a device. Examples of radios include Wi-Fi, GPS, Bluetooth, and NFC.',
  ),
)

export type Radios = v.InferOutput<typeof RadiosSchema>

export const ScheduleRunConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      extraDataPackageArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN of the extra data for the run. The extra data is a .zip file that AWS Device Farm extracts to external data for Android or the app's sandbox for iOS.",
          ),
        ),
      ]),
      networkProfileArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('Reserved for internal use.')),
      ]),
      locale: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Information about the locale that is used for the run.')),
      ]),
      location: v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('Information about the location that is used for the run.')),
      ]),
      vpceConfigurationArns: v.intersect([
        AmazonResourceNamesSchema,
        v.pipe(v.any(), v.description('An array of ARNs for your VPC endpoint configurations.')),
      ]),
      customerArtifactPaths: v.intersect([
        CustomerArtifactPathsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Input <code>CustomerArtifactPaths</code> object for the scheduled run configuration.',
          ),
        ),
      ]),
      radios: v.intersect([
        RadiosSchema,
        v.pipe(v.any(), v.description('Information about the radio states for the run.')),
      ]),
      auxiliaryApps: v.intersect([
        AmazonResourceNamesSchema,
        v.pipe(
          v.any(),
          v.description('A list of upload ARNs for app packages to be installed with your app.'),
        ),
      ]),
      billingMethod: v.intersect([
        BillingMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have purchased unmetered device slots, you must set this parameter to <code>unmetered</code> to make use of them. Otherwise, your run counts against your metered time.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the settings for a run. Includes things like location, radio states, auxiliary apps, and network profiles.',
  ),
)

export type ScheduleRunConfiguration = v.InferOutput<typeof ScheduleRunConfigurationSchema>

export const GetDevicePoolCompatibilityRequestSchema = v.pipe(
  v.object({
    devicePoolArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The device pool's ARN.")),
    ]),
    appArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the app that is associated with the specified device pool.'),
        ),
      ]),
    ),
    testType: v.optional(
      v.intersect([
        TestTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The test type for the specified device pool.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ.</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_PYTHON.</p> </li> <li> <p>APPIUM_NODE.</p> </li> <li> <p>APPIUM_RUBY.</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_WEB_PYTHON.</p> </li> <li> <p>APPIUM_WEB_NODE.</p> </li> <li> <p>APPIUM_WEB_RUBY.</p> </li> <li> <p>CALABASH.</p> </li> <li> <p>INSTRUMENTATION.</p> </li> <li> <p>UIAUTOMATION.</p> </li> <li> <p>UIAUTOMATOR.</p> </li> <li> <p>XCTEST.</p> </li> <li> <p>XCTEST_UI.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    test: v.optional(
      v.intersect([
        ScheduleRunTestSchema,
        v.pipe(
          v.any(),
          v.description('Information about the uploaded test to be run against the device pool.'),
        ),
      ]),
    ),
    configuration: v.optional(
      v.intersect([
        ScheduleRunConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains information about the settings for a run.'),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the get device pool compatibility operation.'),
)

export type GetDevicePoolCompatibilityRequest = v.InferOutput<
  typeof GetDevicePoolCompatibilityRequestSchema
>

export const GetInstanceProfileResultSchema = v.partial(
  v.object({
    instanceProfile: v.intersect([
      InstanceProfileSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about an instance profile.'),
      ),
    ]),
  }),
)

export type GetInstanceProfileResult = v.InferOutput<typeof GetInstanceProfileResultSchema>

export const GetInstanceProfileRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of an instance profile.')),
  ]),
})

export type GetInstanceProfileRequest = v.InferOutput<typeof GetInstanceProfileRequestSchema>

export const CountersSchema = v.pipe(
  v.partial(
    v.object({
      total: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total number of entities.')),
      ]),
      passed: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of passed entities.')),
      ]),
      failed: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of failed entities.')),
      ]),
      warned: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of warned entities.')),
      ]),
      errored: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of errored entities.')),
      ]),
      stopped: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of stopped entities.')),
      ]),
      skipped: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of skipped entities.')),
      ]),
    }),
  ),
  v.description('Represents entity counters.'),
)

export type Counters = v.InferOutput<typeof CountersSchema>

export const VideoCaptureSchema = v.boolean()

export type VideoCapture = v.InferOutput<typeof VideoCaptureSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The job's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The job's name."))]),
      type: v.intersect([
        TestTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The job's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          ),
        ),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the job was created.')),
      ]),
      status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The job's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          ),
        ),
      ]),
      result: v.intersect([
        ExecutionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The job's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          ),
        ),
      ]),
      started: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The job's start time.")),
      ]),
      stopped: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The job's stop time.")),
      ]),
      counters: v.intersect([
        CountersSchema,
        v.pipe(v.any(), v.description("The job's result counters.")),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("A message about the job's result.")),
      ]),
      device: v.intersect([
        DeviceSchema,
        v.pipe(v.any(), v.description('The device (phone or tablet).')),
      ]),
      instanceArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the instance.')),
      ]),
      deviceMinutes: v.intersect([
        DeviceMinutesSchema,
        v.pipe(
          v.any(),
          v.description('Represents the total (metered or unmetered) minutes used by the job.'),
        ),
      ]),
      videoEndpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The endpoint for streaming device video.')),
      ]),
      videoCapture: v.intersect([
        VideoCaptureSchema,
        v.pipe(
          v.any(),
          v.description(
            'This value is set to true if video capture is enabled. Otherwise, it is set to false.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a device.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const GetJobResultSchema = v.pipe(
  v.partial(
    v.object({
      job: v.intersect([
        JobSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains information about the requested job.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a get job request.'),
  v.metadata({ examples: [{ job: {} }] }),
)

export type GetJobResult = v.InferOutput<typeof GetJobResultSchema>

export const GetJobRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([AmazonResourceNameSchema, v.pipe(v.any(), v.description("The job's ARN."))]),
  }),
  v.description('Represents a request to the get job operation.'),
)

export type GetJobRequest = v.InferOutput<typeof GetJobRequestSchema>

export const GetNetworkProfileResultSchema = v.partial(
  v.object({
    networkProfile: v.intersect([
      NetworkProfileSchema,
      v.pipe(v.any(), v.description('The network profile.')),
    ]),
  }),
)

export type GetNetworkProfileResult = v.InferOutput<typeof GetNetworkProfileResultSchema>

export const GetNetworkProfileRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The ARN of the network profile to return information about.')),
  ]),
})

export type GetNetworkProfileRequest = v.InferOutput<typeof GetNetworkProfileRequestSchema>

export const OfferingTransactionTypeSchema = v.picklist(['PURCHASE', 'RENEW', 'SYSTEM'])

export type OfferingTransactionType = v.InferOutput<typeof OfferingTransactionTypeSchema>

export const OfferingIdentifierSchema = v.pipe(v.string(), v.minCodePoints(32))

export type OfferingIdentifier = v.InferOutput<typeof OfferingIdentifierSchema>

export const OfferingTypeSchema = v.literal('RECURRING')

export type OfferingType = v.InferOutput<typeof OfferingTypeSchema>

export const CurrencyCodeSchema = v.literal('USD')

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const MonetaryAmountSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The numerical amount of an offering or transaction.')),
      ]),
      currencyCode: v.intersect([
        CurrencyCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The currency code of a monetary amount. For example, <code>USD</code> means U.S. dollars.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A number that represents the monetary amount for an offering or transaction.'),
)

export type MonetaryAmount = v.InferOutput<typeof MonetaryAmountSchema>

export const RecurringChargeFrequencySchema = v.literal('MONTHLY')

export type RecurringChargeFrequency = v.InferOutput<typeof RecurringChargeFrequencySchema>

export const RecurringChargeSchema = v.pipe(
  v.partial(
    v.object({
      cost: v.intersect([
        MonetaryAmountSchema,
        v.pipe(v.any(), v.description('The cost of the recurring charge.')),
      ]),
      frequency: v.intersect([
        RecurringChargeFrequencySchema,
        v.pipe(v.any(), v.description('The frequency in which charges recur.')),
      ]),
    }),
  ),
  v.description('Specifies whether charges for devices are recurring.'),
)

export type RecurringCharge = v.InferOutput<typeof RecurringChargeSchema>

export const RecurringChargesSchema = v.array(RecurringChargeSchema)

export type RecurringCharges = v.InferOutput<typeof RecurringChargesSchema>

export const OfferingSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        OfferingIdentifierSchema,
        v.pipe(v.any(), v.description('The ID that corresponds to a device offering.')),
      ]),
      description: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('A string that describes the offering.')),
      ]),
      type: v.intersect([
        OfferingTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of offering (for example, <code>RECURRING</code>) for a device.'),
        ),
      ]),
      platform: v.intersect([
        DevicePlatformSchema,
        v.pipe(
          v.any(),
          v.description(
            'The platform of the device (for example, <code>ANDROID</code> or <code>IOS</code>).',
          ),
        ),
      ]),
      recurringCharges: v.intersect([
        RecurringChargesSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether there are recurring charges for the offering.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the metadata of a device offering.'),
)

export type Offering = v.InferOutput<typeof OfferingSchema>

export const OfferingStatusSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        OfferingTransactionTypeSchema,
        v.pipe(v.any(), v.description('The type specified for the offering status.')),
      ]),
      offering: v.intersect([
        OfferingSchema,
        v.pipe(v.any(), v.description('Represents the metadata of an offering status.')),
      ]),
      quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of available devices in the offering.')),
      ]),
      effectiveOn: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which the offering is effective.')),
      ]),
    }),
  ),
  v.description('The status of the offering.'),
)

export type OfferingStatus = v.InferOutput<typeof OfferingStatusSchema>

export const OfferingStatusMapSchema = v.record(v.string(), OfferingStatusSchema)

export type OfferingStatusMap = v.InferOutput<typeof OfferingStatusMapSchema>

export const PaginationTokenSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(1024))

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const GetOfferingStatusResultSchema = v.pipe(
  v.partial(
    v.object({
      current: v.intersect([
        OfferingStatusMapSchema,
        v.pipe(
          v.any(),
          v.description('When specified, gets the offering status for the current period.'),
        ),
      ]),
      nextPeriod: v.intersect([
        OfferingStatusMapSchema,
        v.pipe(
          v.any(),
          v.description('When specified, gets the offering status for the next period.'),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns the status result for a device offering.'),
  v.metadata({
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
  }),
)

export type GetOfferingStatusResult = v.InferOutput<typeof GetOfferingStatusResultSchema>

export const GetOfferingStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the request to retrieve the offering status for the specified customer or account.',
  ),
)

export type GetOfferingStatusRequest = v.InferOutput<typeof GetOfferingStatusRequestSchema>

export const NotEligibleExceptionSchema = v.any()

export type NotEligibleException = v.InferOutput<typeof NotEligibleExceptionSchema>

export const GetProjectResultSchema = v.pipe(
  v.partial(
    v.object({
      project: v.intersect([
        ProjectSchema,
        v.pipe(v.any(), v.description('The project to get information about.')),
      ]),
    }),
  ),
  v.description('Represents the result of a get project request.'),
  v.metadata({
    examples: [
      {
        project: {
          name: 'My Project',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
          created: '1472660939.152',
        },
      },
    ],
  }),
)

export type GetProjectResult = v.InferOutput<typeof GetProjectResultSchema>

export const GetProjectRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The project's ARN.")),
    ]),
  }),
  v.description('Represents a request to the get project operation.'),
)

export type GetProjectRequest = v.InferOutput<typeof GetProjectRequestSchema>

export const GetRemoteAccessSessionResultSchema = v.pipe(
  v.partial(
    v.object({
      remoteAccessSession: v.intersect([
        RemoteAccessSessionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that lists detailed information about the remote access session.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server that lists detailed information about the remote access session.',
  ),
  v.metadata({ examples: [{ remoteAccessSession: {} }] }),
)

export type GetRemoteAccessSessionResult = v.InferOutput<typeof GetRemoteAccessSessionResultSchema>

export const GetRemoteAccessSessionRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the remote access session about which you want to get session information.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents the request to get information about the specified remote access session.',
  ),
)

export type GetRemoteAccessSessionRequest = v.InferOutput<
  typeof GetRemoteAccessSessionRequestSchema
>

export const ExecutionResultCodeSchema = v.picklist(['PARSING_FAILED', 'VPC_ENDPOINT_SETUP_FAILED'])

export type ExecutionResultCode = v.InferOutput<typeof ExecutionResultCodeSchema>

export const DeviceFilterAttributeSchema = v.picklist([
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

export type DeviceFilterAttribute = v.InferOutput<typeof DeviceFilterAttributeSchema>

export const DeviceFilterValuesSchema = v.array(StringSchema)

export type DeviceFilterValues = v.InferOutput<typeof DeviceFilterValuesSchema>

export const DeviceFilterSchema = v.pipe(
  v.object({
    attribute: v.intersect([
      DeviceFilterAttributeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model (for example, iPad 5th Gen).</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> </dl>',
        ),
      ),
    ]),
    operator: v.intersect([
      RuleOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies how Device Farm compares the filter's attribute to the value. See the attribute descriptions.",
        ),
      ),
    ]),
    values: v.intersect([
      DeviceFilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of one or more filter values used in a device filter.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Represents a device filter used to select a set of devices to be included in a test run. This data structure is passed in as the <code>deviceSelectionConfiguration</code> parameter to <code>ScheduleRun</code>. For an example of the JSON request syntax, see <a>ScheduleRun</a>.</p> <p>It is also passed in as the <code>filters</code> parameter to <code>ListDevices</code>. For an example of the JSON request syntax, see <a>ListDevices</a>.</p>',
  ),
)

export type DeviceFilter = v.InferOutput<typeof DeviceFilterSchema>

export const DeviceFiltersSchema = v.array(DeviceFilterSchema)

export type DeviceFilters = v.InferOutput<typeof DeviceFiltersSchema>

export const DeviceSelectionResultSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        DeviceFiltersSchema,
        v.pipe(v.any(), v.description('The filters in a device selection result.')),
      ]),
      matchedDevicesCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of devices that matched the device filter selection criteria.'),
        ),
      ]),
      maxDevices: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of devices to be selected by a device filter and included in a test run.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the run results requested by the device selection configuration and how many devices were returned. For an example of the JSON response syntax, see <a>ScheduleRun</a>.',
  ),
)

export type DeviceSelectionResult = v.InferOutput<typeof DeviceSelectionResultSchema>

export const RunSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The run's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The run's name."))]),
      type: v.intersect([
        TestTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The run's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          ),
        ),
      ]),
      platform: v.intersect([
        DevicePlatformSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The run's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
          ),
        ),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the run was created.')),
      ]),
      status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The run's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          ),
        ),
      ]),
      result: v.intersect([
        ExecutionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The run's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          ),
        ),
      ]),
      started: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The run's start time.")),
      ]),
      stopped: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The run's stop time.")),
      ]),
      counters: v.intersect([
        CountersSchema,
        v.pipe(v.any(), v.description("The run's result counters.")),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("A message about the run's result.")),
      ]),
      totalJobs: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total number of jobs for the run.')),
      ]),
      completedJobs: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total number of completed jobs.')),
      ]),
      billingMethod: v.intersect([
        BillingMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have unmetered device slots, you must set this to <code>unmetered</code> to use them. Otherwise, the run is counted toward metered device minutes.</p> </note>',
          ),
        ),
      ]),
      deviceMinutes: v.intersect([
        DeviceMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the total (metered or unmetered) minutes used by the test run.',
          ),
        ),
      ]),
      networkProfile: v.intersect([
        NetworkProfileSchema,
        v.pipe(v.any(), v.description('The network profile being used for a test run.')),
      ]),
      parsingResultUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Read-only URL for an object in an S3 bucket where you can get the parsing results of the test package. If the test package doesn't parse, the reason why it doesn't parse appears in the file that this URL points to.",
          ),
        ),
      ]),
      resultCode: v.intersect([
        ExecutionResultCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supporting field for the result field. Set only if <code>result</code> is <code>SKIPPED</code>. <code>PARSING_FAILED</code> if the result is skipped because of test package parsing failure.',
          ),
        ),
      ]),
      seed: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'For fuzz tests, this is a seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.',
          ),
        ),
      ]),
      appUpload: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('An app to upload or that has been uploaded.')),
      ]),
      eventCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'For fuzz tests, this is the number of events, between 1 and 10000, that the UI fuzz test should perform.',
          ),
        ),
      ]),
      jobTimeoutMinutes: v.intersect([
        JobTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description('The number of minutes the job executes before it times out.'),
        ),
      ]),
      devicePoolArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the device pool for the run.')),
      ]),
      locale: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Information about the locale that is used for the run.')),
      ]),
      radios: v.intersect([
        RadiosSchema,
        v.pipe(v.any(), v.description('Information about the radio states for the run.')),
      ]),
      location: v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('Information about the location that is used for the run.')),
      ]),
      customerArtifactPaths: v.intersect([
        CustomerArtifactPathsSchema,
        v.pipe(
          v.any(),
          v.description('Output <code>CustomerArtifactPaths</code> object for the test run.'),
        ),
      ]),
      webUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Device Farm console URL for the recording of the run.')),
      ]),
      skipAppResign: v.intersect([
        SkipAppResignSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          ),
        ),
      ]),
      testSpecArn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the YAML-formatted test specification for the run.'),
        ),
      ]),
      deviceSelectionResult: v.intersect([
        DeviceSelectionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'The results of a device filter used to select the devices for a test run.',
          ),
        ),
      ]),
      vpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description('The VPC security groups and subnets that are attached to a project.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a test run on a set of devices with a given app package, test parameters, and so on.',
  ),
)

export type Run = v.InferOutput<typeof RunSchema>

export const GetRunResultSchema = v.pipe(
  v.partial(
    v.object({
      run: v.intersect([RunSchema, v.pipe(v.any(), v.description('The run to get results from.'))]),
    }),
  ),
  v.description('Represents the result of a get run request.'),
  v.metadata({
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
  }),
)

export type GetRunResult = v.InferOutput<typeof GetRunResultSchema>

export const GetRunRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([AmazonResourceNameSchema, v.pipe(v.any(), v.description("The run's ARN."))]),
  }),
  v.description('Represents a request to the get run operation.'),
)

export type GetRunRequest = v.InferOutput<typeof GetRunRequestSchema>

export const SuiteSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The suite's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The suite's name."))]),
      type: v.intersect([
        TestTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The suite's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER </p> <note> <p>Only available for Android; an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          ),
        ),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the suite was created.')),
      ]),
      status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The suite's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          ),
        ),
      ]),
      result: v.intersect([
        ExecutionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The suite's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          ),
        ),
      ]),
      started: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The suite's start time.")),
      ]),
      stopped: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The suite's stop time.")),
      ]),
      counters: v.intersect([
        CountersSchema,
        v.pipe(v.any(), v.description("The suite's result counters.")),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("A message about the suite's result.")),
      ]),
      deviceMinutes: v.intersect([
        DeviceMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the total (metered or unmetered) minutes used by the test suite.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a collection of one or more tests.'),
)

export type Suite = v.InferOutput<typeof SuiteSchema>

export const GetSuiteResultSchema = v.pipe(
  v.partial(
    v.object({
      suite: v.intersect([
        SuiteSchema,
        v.pipe(v.any(), v.description('A collection of one or more tests.')),
      ]),
    }),
  ),
  v.description('Represents the result of a get suite request.'),
  v.metadata({ examples: [{ suite: {} }] }),
)

export type GetSuiteResult = v.InferOutput<typeof GetSuiteResultSchema>

export const GetSuiteRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The suite's ARN.")),
    ]),
  }),
  v.description('Represents a request to the get suite operation.'),
)

export type GetSuiteRequest = v.InferOutput<typeof GetSuiteRequestSchema>

export const TestSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The test's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The test's name."))]),
      type: v.intersect([
        TestTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
          ),
        ),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('When the test was created.')),
      ]),
      status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The test's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
          ),
        ),
      ]),
      result: v.intersect([
        ExecutionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The test's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          ),
        ),
      ]),
      started: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The test's start time.")),
      ]),
      stopped: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description("The test's stop time.")),
      ]),
      counters: v.intersect([
        CountersSchema,
        v.pipe(v.any(), v.description("The test's result counters.")),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("A message about the test's result.")),
      ]),
      deviceMinutes: v.intersect([
        DeviceMinutesSchema,
        v.pipe(
          v.any(),
          v.description('Represents the total (metered or unmetered) minutes used by the test.'),
        ),
      ]),
    }),
  ),
  v.description('Represents a condition that is evaluated.'),
)

export type Test = v.InferOutput<typeof TestSchema>

export const GetTestResultSchema = v.pipe(
  v.partial(
    v.object({
      test: v.intersect([
        TestSchema,
        v.pipe(v.any(), v.description('A test condition that is evaluated.')),
      ]),
    }),
  ),
  v.description('Represents the result of a get test request.'),
  v.metadata({ examples: [{ test: {} }] }),
)

export type GetTestResult = v.InferOutput<typeof GetTestResultSchema>

export const GetTestRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([AmazonResourceNameSchema, v.pipe(v.any(), v.description("The test's ARN."))]),
  }),
  v.description('Represents a request to the get test operation.'),
)

export type GetTestRequest = v.InferOutput<typeof GetTestRequestSchema>

export const GetTestGridProjectResultSchema = v.partial(
  v.object({
    testGridProject: v.intersect([
      TestGridProjectSchema,
      v.pipe(v.any(), v.description('A <a>TestGridProject</a>.')),
    ]),
  }),
)

export type GetTestGridProjectResult = v.InferOutput<typeof GetTestGridProjectResultSchema>

export const GetTestGridProjectRequestSchema = v.object({
  projectArn: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the Selenium testing project, from either <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
      ),
    ),
  ]),
})

export type GetTestGridProjectRequest = v.InferOutput<typeof GetTestGridProjectRequestSchema>

export const TestGridSessionStatusSchema = v.picklist(['ACTIVE', 'CLOSED', 'ERRORED'])

export type TestGridSessionStatus = v.InferOutput<typeof TestGridSessionStatusSchema>

export const TestGridSessionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        DeviceFarmArnSchema,
        v.pipe(v.any(), v.description('The ARN of the session.')),
      ]),
      status: v.intersect([
        TestGridSessionStatusSchema,
        v.pipe(v.any(), v.description('The state of the session.')),
      ]),
      created: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the session was started.')),
      ]),
      ended: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the session ended.')),
      ]),
      billingMinutes: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The number of billed minutes that were used for this session. '),
        ),
      ]),
      seleniumProperties: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON object of options and parameters passed to the Selenium WebDriver.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A <a>TestGridSession</a> is a single instance of a browser launched from the URL provided by a call to <a>CreateTestGridUrl</a>.',
  ),
)

export type TestGridSession = v.InferOutput<typeof TestGridSessionSchema>

export const GetTestGridSessionResultSchema = v.partial(
  v.object({
    testGridSession: v.intersect([
      TestGridSessionSchema,
      v.pipe(v.any(), v.description('The <a>TestGridSession</a> that was requested.')),
    ]),
  }),
)

export type GetTestGridSessionResult = v.InferOutput<typeof GetTestGridSessionResultSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const GetTestGridSessionRequestSchema = v.partial(
  v.object({
    projectArn: v.intersect([
      DeviceFarmArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the project that this session belongs to. See <a>CreateTestGridProject</a> and <a>ListTestGridProjects</a>.',
        ),
      ),
    ]),
    sessionId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('An ID associated with this session.')),
    ]),
    sessionArn: v.intersect([
      DeviceFarmArnSchema,
      v.pipe(v.any(), v.description('An ARN that uniquely identifies a <a>TestGridSession</a>.')),
    ]),
  }),
)

export type GetTestGridSessionRequest = v.InferOutput<typeof GetTestGridSessionRequestSchema>

export const GetUploadResultSchema = v.pipe(
  v.partial(
    v.object({
      upload: v.intersect([
        UploadSchema,
        v.pipe(
          v.any(),
          v.description(
            'An app or a set of one or more tests to upload or that have been uploaded.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a get upload request.'),
  v.metadata({ examples: [{ upload: {} }] }),
)

export type GetUploadResult = v.InferOutput<typeof GetUploadResultSchema>

export const GetUploadRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The upload's ARN.")),
    ]),
  }),
  v.description('Represents a request to the get upload operation.'),
)

export type GetUploadRequest = v.InferOutput<typeof GetUploadRequestSchema>

export const GetVPCEConfigurationResultSchema = v.partial(
  v.object({
    vpceConfiguration: v.intersect([
      VPCEConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your VPC endpoint configuration.'),
      ),
    ]),
  }),
)

export type GetVPCEConfigurationResult = v.InferOutput<typeof GetVPCEConfigurationResultSchema>

export const GetVPCEConfigurationRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to describe.',
      ),
    ),
  ]),
})

export type GetVPCEConfigurationRequest = v.InferOutput<typeof GetVPCEConfigurationRequestSchema>

export const InstallToRemoteAccessSessionResultSchema = v.pipe(
  v.partial(
    v.object({
      appUpload: v.intersect([
        UploadSchema,
        v.pipe(v.any(), v.description('An app to upload or that has been uploaded.')),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server after AWS Device Farm makes a request to install to a remote access session.',
  ),
  v.metadata({ examples: [{ appUpload: {} }] }),
)

export type InstallToRemoteAccessSessionResult = v.InferOutput<
  typeof InstallToRemoteAccessSessionResultSchema
>

export const InstallToRemoteAccessSessionRequestSchema = v.pipe(
  v.object({
    remoteAccessSessionArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the remote access session about which you are requesting information.',
        ),
      ),
    ]),
    appArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the app about which you are requesting information.'),
      ),
    ]),
  }),
  v.description(
    'Represents the request to install an Android application (in .apk format) or an iOS application (in .ipa format) as part of a remote access session.',
  ),
)

export type InstallToRemoteAccessSessionRequest = v.InferOutput<
  typeof InstallToRemoteAccessSessionRequestSchema
>

export const ArtifactTypeSchema = v.picklist([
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

export type ArtifactType = v.InferOutput<typeof ArtifactTypeSchema>

export const URLSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type URL = v.InferOutput<typeof URLSchema>

export const ArtifactSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The artifact's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The artifact's name."))]),
      type: v.intersect([
        ArtifactTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The artifact's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>UNKNOWN</p> </li> <li> <p>SCREENSHOT</p> </li> <li> <p>DEVICE_LOG</p> </li> <li> <p>MESSAGE_LOG</p> </li> <li> <p>VIDEO_LOG</p> </li> <li> <p>RESULT_LOG</p> </li> <li> <p>SERVICE_LOG</p> </li> <li> <p>WEBKIT_LOG</p> </li> <li> <p>INSTRUMENTATION_OUTPUT</p> </li> <li> <p>EXERCISER_MONKEY_OUTPUT: the artifact (log) generated by an Android fuzz test.</p> </li> <li> <p>CALABASH_JSON_OUTPUT</p> </li> <li> <p>CALABASH_PRETTY_OUTPUT</p> </li> <li> <p>CALABASH_STANDARD_OUTPUT</p> </li> <li> <p>CALABASH_JAVA_XML_OUTPUT</p> </li> <li> <p>AUTOMATION_OUTPUT</p> </li> <li> <p>APPIUM_SERVER_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_XML_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_XML_OUTPUT</p> </li> <li> <p>EXPLORER_EVENT_LOG</p> </li> <li> <p>EXPLORER_SUMMARY_LOG</p> </li> <li> <p>APPLICATION_CRASH_REPORT</p> </li> <li> <p>XCTEST_LOG</p> </li> <li> <p>VIDEO</p> </li> <li> <p>CUSTOMER_ARTIFACT</p> </li> <li> <p>CUSTOMER_ARTIFACT_LOG</p> </li> <li> <p>TESTSPEC_OUTPUT</p> </li> </ul>",
          ),
        ),
      ]),
      extension: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The artifact's file extension.")),
      ]),
      url: v.intersect([
        URLSchema,
        v.pipe(
          v.any(),
          v.description(
            "The presigned Amazon S3 URL that can be used with a GET request to download the artifact's file.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a test. Examples of artifacts include logs and screenshots.',
  ),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactsSchema = v.array(ArtifactSchema)

export type Artifacts = v.InferOutput<typeof ArtifactsSchema>

export const ListArtifactsResultSchema = v.pipe(
  v.partial(
    v.object({
      artifacts: v.intersect([
        ArtifactsSchema,
        v.pipe(v.any(), v.description('Information about the artifacts.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list artifacts operation.'),
)

export type ListArtifactsResult = v.InferOutput<typeof ListArtifactsResultSchema>

export const ArtifactCategorySchema = v.picklist(['SCREENSHOT', 'FILE', 'LOG'])

export type ArtifactCategory = v.InferOutput<typeof ArtifactCategorySchema>

export const ListArtifactsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The run, job, suite, or test ARN.')),
    ]),
    type: v.intersect([
      ArtifactCategorySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list artifacts operation.'),
)

export type ListArtifactsRequest = v.InferOutput<typeof ListArtifactsRequestSchema>

export const ListDeviceInstancesResultSchema = v.partial(
  v.object({
    deviceInstances: v.intersect([
      DeviceInstancesSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your device instances.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListDeviceInstancesResult = v.InferOutput<typeof ListDeviceInstancesResultSchema>

export const ListDeviceInstancesRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the maximum number of items you want to return in the API response.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListDeviceInstancesRequest = v.InferOutput<typeof ListDeviceInstancesRequestSchema>

export const DevicePoolsSchema = v.array(DevicePoolSchema)

export type DevicePools = v.InferOutput<typeof DevicePoolsSchema>

export const ListDevicePoolsResultSchema = v.pipe(
  v.partial(
    v.object({
      devicePools: v.intersect([
        DevicePoolsSchema,
        v.pipe(v.any(), v.description('Information about the device pools.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list device pools request.'),
  v.metadata({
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
  }),
)

export type ListDevicePoolsResult = v.InferOutput<typeof ListDevicePoolsResultSchema>

export const ListDevicePoolsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The project ARN.')),
    ]),
    type: v.optional(
      v.intersect([
        DevicePoolTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the result of a list device pools request.'),
)

export type ListDevicePoolsRequest = v.InferOutput<typeof ListDevicePoolsRequestSchema>

export const DevicesSchema = v.array(DeviceSchema)

export type Devices = v.InferOutput<typeof DevicesSchema>

export const ListDevicesResultSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.intersect([
        DevicesSchema,
        v.pipe(v.any(), v.description('Information about the devices.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list devices operation.'),
  v.metadata({ examples: [{}] }),
)

export type ListDevicesResult = v.InferOutput<typeof ListDevicesResultSchema>

export const ListDevicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the project.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
      filters: v.intersect([
        DeviceFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Used to select a set of devices. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p>Attribute: The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this attribute is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p>Operator: The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p>Values: An array of one or more filter values.</p> <ul> <li> <p>The IN and NOT_IN operators take a values array that has one or more elements.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> <li> <p>In a request, the AVAILABILITY attribute takes the following values: AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list devices request.'),
)

export type ListDevicesRequest = v.InferOutput<typeof ListDevicesRequestSchema>

export const InstanceProfilesSchema = v.array(InstanceProfileSchema)

export type InstanceProfiles = v.InferOutput<typeof InstanceProfilesSchema>

export const ListInstanceProfilesResultSchema = v.partial(
  v.object({
    instanceProfiles: v.intersect([
      InstanceProfilesSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your instance profiles.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListInstanceProfilesResult = v.InferOutput<typeof ListInstanceProfilesResultSchema>

export const ListInstanceProfilesRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the maximum number of items you want to return in the API response.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListInstanceProfilesRequest = v.InferOutput<typeof ListInstanceProfilesRequestSchema>

export const JobsSchema = v.array(JobSchema)

export type Jobs = v.InferOutput<typeof JobsSchema>

export const ListJobsResultSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.intersect([
        JobsSchema,
        v.pipe(v.any(), v.description('Information about the jobs.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list jobs request.'),
)

export type ListJobsResult = v.InferOutput<typeof ListJobsResultSchema>

export const ListJobsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The run's Amazon Resource Name (ARN).")),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list jobs operation.'),
)

export type ListJobsRequest = v.InferOutput<typeof ListJobsRequestSchema>

export const NetworkProfilesSchema = v.array(NetworkProfileSchema)

export type NetworkProfiles = v.InferOutput<typeof NetworkProfilesSchema>

export const ListNetworkProfilesResultSchema = v.partial(
  v.object({
    networkProfiles: v.intersect([
      NetworkProfilesSchema,
      v.pipe(v.any(), v.description('A list of the available network profiles.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListNetworkProfilesResult = v.InferOutput<typeof ListNetworkProfilesResultSchema>

export const ListNetworkProfilesRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the project for which you want to list network profiles.',
      ),
    ),
  ]),
  type: v.optional(
    v.intersect([
      NetworkProfileTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of network profile to return information about. Valid values are listed here.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  ),
})

export type ListNetworkProfilesRequest = v.InferOutput<typeof ListNetworkProfilesRequestSchema>

export const OfferingPromotionIdentifierSchema = v.pipe(v.string(), v.minCodePoints(4))

export type OfferingPromotionIdentifier = v.InferOutput<typeof OfferingPromotionIdentifierSchema>

export const OfferingPromotionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        OfferingPromotionIdentifierSchema,
        v.pipe(v.any(), v.description('The ID of the offering promotion.')),
      ]),
      description: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('A string that describes the offering promotion.')),
      ]),
    }),
  ),
  v.description('Represents information about an offering promotion.'),
)

export type OfferingPromotion = v.InferOutput<typeof OfferingPromotionSchema>

export const OfferingPromotionsSchema = v.array(OfferingPromotionSchema)

export type OfferingPromotions = v.InferOutput<typeof OfferingPromotionsSchema>

export const ListOfferingPromotionsResultSchema = v.partial(
  v.object({
    offeringPromotions: v.intersect([
      OfferingPromotionsSchema,
      v.pipe(v.any(), v.description('Information about the offering promotions.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier to be used in the next call to this operation, to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListOfferingPromotionsResult = v.InferOutput<typeof ListOfferingPromotionsResultSchema>

export const ListOfferingPromotionsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListOfferingPromotionsRequest = v.InferOutput<
  typeof ListOfferingPromotionsRequestSchema
>

export const TransactionIdentifierSchema = v.pipe(v.string(), v.minCodePoints(32))

export type TransactionIdentifier = v.InferOutput<typeof TransactionIdentifierSchema>

export const OfferingTransactionSchema = v.pipe(
  v.partial(
    v.object({
      offeringStatus: v.intersect([
        OfferingStatusSchema,
        v.pipe(v.any(), v.description('The status of an offering transaction.')),
      ]),
      transactionId: v.intersect([
        TransactionIdentifierSchema,
        v.pipe(v.any(), v.description('The transaction ID of the offering transaction.')),
      ]),
      offeringPromotionId: v.intersect([
        OfferingPromotionIdentifierSchema,
        v.pipe(v.any(), v.description('The ID that corresponds to a device offering promotion.')),
      ]),
      createdOn: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date on which an offering transaction was created.')),
      ]),
      cost: v.intersect([
        MonetaryAmountSchema,
        v.pipe(v.any(), v.description('The cost of an offering transaction.')),
      ]),
    }),
  ),
  v.description('Represents the metadata of an offering transaction.'),
)

export type OfferingTransaction = v.InferOutput<typeof OfferingTransactionSchema>

export const OfferingTransactionsSchema = v.array(OfferingTransactionSchema)

export type OfferingTransactions = v.InferOutput<typeof OfferingTransactionsSchema>

export const ListOfferingTransactionsResultSchema = v.pipe(
  v.partial(
    v.object({
      offeringTransactions: v.intersect([
        OfferingTransactionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The audit log of subscriptions you have purchased and modified through AWS Device Farm.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns the transaction log of the specified offerings.'),
  v.metadata({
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
  }),
)

export type ListOfferingTransactionsResult = v.InferOutput<
  typeof ListOfferingTransactionsResultSchema
>

export const ListOfferingTransactionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the request to list the offering transaction history.'),
)

export type ListOfferingTransactionsRequest = v.InferOutput<
  typeof ListOfferingTransactionsRequestSchema
>

export const OfferingsSchema = v.array(OfferingSchema)

export type Offerings = v.InferOutput<typeof OfferingsSchema>

export const ListOfferingsResultSchema = v.pipe(
  v.partial(
    v.object({
      offerings: v.intersect([
        OfferingsSchema,
        v.pipe(v.any(), v.description('A value that represents the list offering results.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the return values of the list of offerings.'),
  v.metadata({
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
  }),
)

export type ListOfferingsResult = v.InferOutput<typeof ListOfferingsResultSchema>

export const ListOfferingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the request to list all offerings.'),
)

export type ListOfferingsRequest = v.InferOutput<typeof ListOfferingsRequestSchema>

export const ProjectsSchema = v.array(ProjectSchema)

export type Projects = v.InferOutput<typeof ProjectsSchema>

export const ListProjectsResultSchema = v.pipe(
  v.partial(
    v.object({
      projects: v.intersect([
        ProjectsSchema,
        v.pipe(v.any(), v.description('Information about the projects.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list projects request.'),
  v.metadata({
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
  }),
)

export type ListProjectsResult = v.InferOutput<typeof ListProjectsResultSchema>

export const ListProjectsRequestSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a request to the list projects operation.'),
)

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const RemoteAccessSessionsSchema = v.array(RemoteAccessSessionSchema)

export type RemoteAccessSessions = v.InferOutput<typeof RemoteAccessSessionsSchema>

export const ListRemoteAccessSessionsResultSchema = v.pipe(
  v.partial(
    v.object({
      remoteAccessSessions: v.intersect([
        RemoteAccessSessionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that represents the metadata from the service about each remote access session you are requesting.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server after AWS Device Farm makes a request to return information about the remote access session.',
  ),
  v.metadata({ examples: [{ remoteAccessSessions: [] }] }),
)

export type ListRemoteAccessSessionsResult = v.InferOutput<
  typeof ListRemoteAccessSessionsResultSchema
>

export const ListRemoteAccessSessionsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the project about which you are requesting information.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the request to return information about the remote access session.'),
)

export type ListRemoteAccessSessionsRequest = v.InferOutput<
  typeof ListRemoteAccessSessionsRequestSchema
>

export const RunsSchema = v.array(RunSchema)

export type Runs = v.InferOutput<typeof RunsSchema>

export const ListRunsResultSchema = v.pipe(
  v.partial(
    v.object({
      runs: v.intersect([
        RunsSchema,
        v.pipe(v.any(), v.description('Information about the runs.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list runs request.'),
  v.metadata({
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
  }),
)

export type ListRunsResult = v.InferOutput<typeof ListRunsResultSchema>

export const ListRunsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list runs operation.'),
)

export type ListRunsRequest = v.InferOutput<typeof ListRunsRequestSchema>

export const SampleTypeSchema = v.picklist([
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

export type SampleType = v.InferOutput<typeof SampleTypeSchema>

export const SampleSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The sample's ARN.")),
      ]),
      type: v.intersect([
        SampleTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The sample's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>CPU: A CPU sample type. This is expressed as the app processing CPU time (including child processes) as reported by process, as a percentage.</p> </li> <li> <p>MEMORY: A memory usage sample type. This is expressed as the total proportional set size of an app process, in kilobytes.</p> </li> <li> <p>NATIVE_AVG_DRAWTIME</p> </li> <li> <p>NATIVE_FPS</p> </li> <li> <p>NATIVE_FRAMES</p> </li> <li> <p>NATIVE_MAX_DRAWTIME</p> </li> <li> <p>NATIVE_MIN_DRAWTIME</p> </li> <li> <p>OPENGL_AVG_DRAWTIME</p> </li> <li> <p>OPENGL_FPS</p> </li> <li> <p>OPENGL_FRAMES</p> </li> <li> <p>OPENGL_MAX_DRAWTIME</p> </li> <li> <p>OPENGL_MIN_DRAWTIME</p> </li> <li> <p>RX</p> </li> <li> <p>RX_RATE: The total number of bytes per second (TCP and UDP) that are sent, by app process.</p> </li> <li> <p>THREADS: A threads sample type. This is expressed as the total number of threads per app process.</p> </li> <li> <p>TX</p> </li> <li> <p>TX_RATE: The total number of bytes per second (TCP and UDP) that are received, by app process.</p> </li> </ul>",
          ),
        ),
      ]),
      url: v.intersect([
        URLSchema,
        v.pipe(
          v.any(),
          v.description(
            "The presigned Amazon S3 URL that can be used with a GET request to download the sample's file.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a sample of performance data.'),
)

export type Sample = v.InferOutput<typeof SampleSchema>

export const SamplesSchema = v.array(SampleSchema)

export type Samples = v.InferOutput<typeof SamplesSchema>

export const ListSamplesResultSchema = v.pipe(
  v.partial(
    v.object({
      samples: v.intersect([
        SamplesSchema,
        v.pipe(v.any(), v.description('Information about the samples.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list samples request.'),
  v.metadata({ examples: [{ samples: [] }] }),
)

export type ListSamplesResult = v.InferOutput<typeof ListSamplesResultSchema>

export const ListSamplesRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the job used to list samples.'),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list samples operation.'),
)

export type ListSamplesRequest = v.InferOutput<typeof ListSamplesRequestSchema>

export const SuitesSchema = v.array(SuiteSchema)

export type Suites = v.InferOutput<typeof SuitesSchema>

export const ListSuitesResultSchema = v.pipe(
  v.partial(
    v.object({
      suites: v.intersect([
        SuitesSchema,
        v.pipe(v.any(), v.description('Information about the suites.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list suites request.'),
  v.metadata({ examples: [{ suites: [] }] }),
)

export type ListSuitesResult = v.InferOutput<typeof ListSuitesResultSchema>

export const ListSuitesRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The job's Amazon Resource Name (ARN).")),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list suites operation.'),
)

export type ListSuitesRequest = v.InferOutput<typeof ListSuitesRequestSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor in a tag category (key).',
        ),
      ),
    ]),
  }),
  v.description(
    'The metadata that you apply to a resource to help you categorize and organize it. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.maxLength(150))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource or resources for which to list tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TestGridProjectsSchema = v.array(TestGridProjectSchema)

export type TestGridProjects = v.InferOutput<typeof TestGridProjectsSchema>

export const ListTestGridProjectsResultSchema = v.partial(
  v.object({
    testGridProjects: v.intersect([
      TestGridProjectsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of TestGridProjects, based on a <a>ListTestGridProjectsRequest</a>.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used for pagination. Pass into <a>ListTestGridProjects</a> to get more results in a paginated request.',
        ),
      ),
    ]),
  }),
)

export type ListTestGridProjectsResult = v.InferOutput<typeof ListTestGridProjectsResultSchema>

export const MaxPageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxPageSize = v.InferOutput<typeof MaxPageSizeSchema>

export const ListTestGridProjectsRequestSchema = v.partial(
  v.object({
    maxResult: v.intersect([
      MaxPageSizeSchema,
      v.pipe(v.any(), v.description('Return no more than this number of results.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('From a response, used to continue a paginated listing. ')),
    ]),
  }),
)

export type ListTestGridProjectsRequest = v.InferOutput<typeof ListTestGridProjectsRequestSchema>

export const TestGridSessionActionSchema = v.pipe(
  v.partial(
    v.object({
      action: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The action taken by the session.')),
      ]),
      started: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the session invoked the action.')),
      ]),
      duration: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in milliseconds, that the action took to complete in the browser.',
          ),
        ),
      ]),
      statusCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('HTTP status code returned to the browser when the action was taken.'),
        ),
      ]),
      requestMethod: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('HTTP method that the browser used to make the request.')),
      ]),
    }),
  ),
  v.description('An action taken by a <a>TestGridSession</a> browser instance.'),
)

export type TestGridSessionAction = v.InferOutput<typeof TestGridSessionActionSchema>

export const TestGridSessionActionsSchema = v.array(TestGridSessionActionSchema)

export type TestGridSessionActions = v.InferOutput<typeof TestGridSessionActionsSchema>

export const ListTestGridSessionActionsResultSchema = v.partial(
  v.object({
    actions: v.intersect([
      TestGridSessionActionsSchema,
      v.pipe(v.any(), v.description('The action taken by the session.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination token.')),
    ]),
  }),
)

export type ListTestGridSessionActionsResult = v.InferOutput<
  typeof ListTestGridSessionActionsResultSchema
>

export const ListTestGridSessionActionsRequestSchema = v.object({
  sessionArn: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(v.any(), v.description('The ARN of the session to retrieve.')),
  ]),
  maxResult: v.optional(
    v.intersect([
      MaxPageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of sessions to return per response.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([PaginationTokenSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type ListTestGridSessionActionsRequest = v.InferOutput<
  typeof ListTestGridSessionActionsRequestSchema
>

export const TestGridSessionArtifactTypeSchema = v.picklist(['UNKNOWN', 'VIDEO', 'SELENIUM_LOG'])

export type TestGridSessionArtifactType = v.InferOutput<typeof TestGridSessionArtifactTypeSchema>

export const TestGridSessionArtifactSchema = v.pipe(
  v.partial(
    v.object({
      filename: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The file name of the artifact.')),
      ]),
      type: v.intersect([
        TestGridSessionArtifactTypeSchema,
        v.pipe(v.any(), v.description('The kind of artifact.')),
      ]),
      url: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('A semi-stable URL to the content of the object.')),
      ]),
    }),
  ),
  v.description(
    '<p>Artifacts are video and other files that are produced in the process of running a browser in an automated context. </p> <note> <p>Video elements might be broken up into multiple artifacts as they grow in size during creation. </p> </note>',
  ),
)

export type TestGridSessionArtifact = v.InferOutput<typeof TestGridSessionArtifactSchema>

export const TestGridSessionArtifactsSchema = v.array(TestGridSessionArtifactSchema)

export type TestGridSessionArtifacts = v.InferOutput<typeof TestGridSessionArtifactsSchema>

export const ListTestGridSessionArtifactsResultSchema = v.partial(
  v.object({
    artifacts: v.intersect([
      TestGridSessionArtifactsSchema,
      v.pipe(
        v.any(),
        v.description('A list of test grid session artifacts for a <a>TestGridSession</a>.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination token.')),
    ]),
  }),
)

export type ListTestGridSessionArtifactsResult = v.InferOutput<
  typeof ListTestGridSessionArtifactsResultSchema
>

export const TestGridSessionArtifactCategorySchema = v.picklist(['VIDEO', 'LOG'])

export type TestGridSessionArtifactCategory = v.InferOutput<
  typeof TestGridSessionArtifactCategorySchema
>

export const ListTestGridSessionArtifactsRequestSchema = v.object({
  sessionArn: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(v.any(), v.description('The ARN of a <a>TestGridSession</a>. ')),
  ]),
  type: v.optional(
    v.intersect([
      TestGridSessionArtifactCategorySchema,
      v.pipe(v.any(), v.description('Limit results to a specified type of artifact.')),
    ]),
  ),
  maxResult: v.optional(
    v.intersect([
      MaxPageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to be returned by a request.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([PaginationTokenSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type ListTestGridSessionArtifactsRequest = v.InferOutput<
  typeof ListTestGridSessionArtifactsRequestSchema
>

export const TestGridSessionsSchema = v.array(TestGridSessionSchema)

export type TestGridSessions = v.InferOutput<typeof TestGridSessionsSchema>

export const ListTestGridSessionsResultSchema = v.partial(
  v.object({
    testGridSessions: v.intersect([
      TestGridSessionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sessions that match the criteria in a <a>ListTestGridSessionsRequest</a>. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination token.')),
    ]),
  }),
)

export type ListTestGridSessionsResult = v.InferOutput<typeof ListTestGridSessionsResultSchema>

export const ListTestGridSessionsRequestSchema = v.object({
  projectArn: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(v.any(), v.description('ARN of a <a>TestGridProject</a>.')),
  ]),
  status: v.optional(
    v.intersect([
      TestGridSessionStatusSchema,
      v.pipe(v.any(), v.description('Return only sessions in this state.')),
    ]),
  ),
  creationTimeAfter: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('Return only sessions created after this time.')),
    ]),
  ),
  creationTimeBefore: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('Return only sessions created before this time.')),
    ]),
  ),
  endTimeAfter: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('Return only sessions that ended after this time.')),
    ]),
  ),
  endTimeBefore: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('Return only sessions that ended before this time.')),
    ]),
  ),
  maxResult: v.optional(
    v.intersect([
      MaxPageSizeSchema,
      v.pipe(v.any(), v.description('Return only this many results at a time.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([PaginationTokenSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type ListTestGridSessionsRequest = v.InferOutput<typeof ListTestGridSessionsRequestSchema>

export const TestsSchema = v.array(TestSchema)

export type Tests = v.InferOutput<typeof TestsSchema>

export const ListTestsResultSchema = v.pipe(
  v.partial(
    v.object({
      tests: v.intersect([
        TestsSchema,
        v.pipe(v.any(), v.description('Information about the tests.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list tests request.'),
  v.metadata({ examples: [{ tests: [] }] }),
)

export type ListTestsResult = v.InferOutput<typeof ListTestsResultSchema>

export const ListTestsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The test suite's Amazon Resource Name (ARN).")),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list tests operation.'),
)

export type ListTestsRequest = v.InferOutput<typeof ListTestsRequestSchema>

export const ProblemDetailSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description("The problem detail's ARN.")),
      ]),
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description("The problem detail's name."))]),
    }),
  ),
  v.description('Information about a problem detail.'),
)

export type ProblemDetail = v.InferOutput<typeof ProblemDetailSchema>

export const ProblemSchema = v.pipe(
  v.partial(
    v.object({
      run: v.intersect([
        ProblemDetailSchema,
        v.pipe(v.any(), v.description('Information about the associated run.')),
      ]),
      job: v.intersect([
        ProblemDetailSchema,
        v.pipe(v.any(), v.description('Information about the associated job.')),
      ]),
      suite: v.intersect([
        ProblemDetailSchema,
        v.pipe(v.any(), v.description('Information about the associated suite.')),
      ]),
      test: v.intersect([
        ProblemDetailSchema,
        v.pipe(v.any(), v.description('Information about the associated test.')),
      ]),
      device: v.intersect([
        DeviceSchema,
        v.pipe(v.any(), v.description('Information about the associated device.')),
      ]),
      result: v.intersect([
        ExecutionResultSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The problem's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
          ),
        ),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("A message about the problem's result.")),
      ]),
    }),
  ),
  v.description('Represents a specific warning or failure.'),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const ProblemsSchema = v.array(ProblemSchema)

export type Problems = v.InferOutput<typeof ProblemsSchema>

export const UniqueProblemSchema = v.pipe(
  v.partial(
    v.object({
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description("A message about the unique problems' result.")),
      ]),
      problems: v.intersect([
        ProblemsSchema,
        v.pipe(v.any(), v.description('Information about the problems.')),
      ]),
    }),
  ),
  v.description('A collection of one or more problems, grouped by their result.'),
)

export type UniqueProblem = v.InferOutput<typeof UniqueProblemSchema>

export const UniqueProblemsSchema = v.array(UniqueProblemSchema)

export type UniqueProblems = v.InferOutput<typeof UniqueProblemsSchema>

export const UniqueProblemsByExecutionResultMapSchema = v.record(v.string(), UniqueProblemsSchema)

export type UniqueProblemsByExecutionResultMap = v.InferOutput<
  typeof UniqueProblemsByExecutionResultMapSchema
>

export const ListUniqueProblemsResultSchema = v.pipe(
  v.partial(
    v.object({
      uniqueProblems: v.intersect([
        UniqueProblemsByExecutionResultMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the unique problems.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>',
          ),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list unique problems request.'),
  v.metadata({ examples: [{ uniqueProblems: {} }] }),
)

export type ListUniqueProblemsResult = v.InferOutput<typeof ListUniqueProblemsResultSchema>

export const ListUniqueProblemsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description("The unique problems' ARNs.")),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list unique problems operation.'),
)

export type ListUniqueProblemsRequest = v.InferOutput<typeof ListUniqueProblemsRequestSchema>

export const UploadsSchema = v.array(UploadSchema)

export type Uploads = v.InferOutput<typeof UploadsSchema>

export const ListUploadsResultSchema = v.pipe(
  v.partial(
    v.object({
      uploads: v.intersect([
        UploadsSchema,
        v.pipe(v.any(), v.description('Information about the uploads.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the result of a list uploads request.'),
  v.metadata({ examples: [{ uploads: [] }] }),
)

export type ListUploadsResult = v.InferOutput<typeof ListUploadsResultSchema>

export const ListUploadsRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the project for which you want to list uploads.',
        ),
      ),
    ]),
    type: v.optional(
      v.intersect([
        UploadTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of upload.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p> APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the list uploads operation.'),
)

export type ListUploadsRequest = v.InferOutput<typeof ListUploadsRequestSchema>

export const VPCEConfigurationsSchema = v.array(VPCEConfigurationSchema)

export type VPCEConfigurations = v.InferOutput<typeof VPCEConfigurationsSchema>

export const ListVPCEConfigurationsResultSchema = v.partial(
  v.object({
    vpceConfigurations: v.intersect([
      VPCEConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>VPCEConfiguration</code> objects that contain information about your VPC endpoint configuration.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListVPCEConfigurationsResult = v.InferOutput<typeof ListVPCEConfigurationsResultSchema>

export const ListVPCEConfigurationsRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'An integer that specifies the maximum number of items you want to return in the API response.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        ),
      ),
    ]),
  }),
)

export type ListVPCEConfigurationsRequest = v.InferOutput<
  typeof ListVPCEConfigurationsRequestSchema
>

export const PurchaseOfferingResultSchema = v.pipe(
  v.partial(
    v.object({
      offeringTransaction: v.intersect([
        OfferingTransactionSchema,
        v.pipe(
          v.any(),
          v.description('Represents the offering transaction for the purchase result.'),
        ),
      ]),
    }),
  ),
  v.description('The result of the purchase offering (for example, success or failure).'),
  v.metadata({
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
  }),
)

export type PurchaseOfferingResult = v.InferOutput<typeof PurchaseOfferingResultSchema>

export const PurchaseOfferingRequestSchema = v.pipe(
  v.object({
    offeringId: v.intersect([
      OfferingIdentifierSchema,
      v.pipe(v.any(), v.description('The ID of the offering.')),
    ]),
    quantity: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('The number of device slots to purchase in an offering request.'),
      ),
    ]),
    offeringPromotionId: v.optional(
      v.intersect([
        OfferingPromotionIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the offering promotion to be applied to the purchase.'),
        ),
      ]),
    ),
  }),
  v.description('Represents a request for a purchase offering.'),
)

export type PurchaseOfferingRequest = v.InferOutput<typeof PurchaseOfferingRequestSchema>

export const RenewOfferingResultSchema = v.pipe(
  v.partial(
    v.object({
      offeringTransaction: v.intersect([
        OfferingTransactionSchema,
        v.pipe(
          v.any(),
          v.description('Represents the status of the offering transaction for the renewal.'),
        ),
      ]),
    }),
  ),
  v.description('The result of a renewal offering.'),
  v.metadata({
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
  }),
)

export type RenewOfferingResult = v.InferOutput<typeof RenewOfferingResultSchema>

export const RenewOfferingRequestSchema = v.pipe(
  v.object({
    offeringId: v.intersect([
      OfferingIdentifierSchema,
      v.pipe(v.any(), v.description('The ID of a request to renew an offering.')),
    ]),
    quantity: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The quantity requested in an offering renewal.')),
    ]),
  }),
  v.description('A request that represents an offering renewal.'),
)

export type RenewOfferingRequest = v.InferOutput<typeof RenewOfferingRequestSchema>

export const ScheduleRunResultSchema = v.pipe(
  v.partial(
    v.object({
      run: v.intersect([
        RunSchema,
        v.pipe(v.any(), v.description('Information about the scheduled run.')),
      ]),
    }),
  ),
  v.description('Represents the result of a schedule run request.'),
  v.metadata({ examples: [{ run: {} }] }),
)

export type ScheduleRunResult = v.InferOutput<typeof ScheduleRunResultSchema>

export const DeviceSelectionConfigurationSchema = v.pipe(
  v.object({
    filters: v.intersect([
      DeviceFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Used to dynamically select a set of devices for a test run. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p> <b>Attribute</b> </p> <p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p> <b>Operator</b> </p> <p>The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p> <b>Values</b> </p> <p>An array of one or more filter values.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
    maxDevices: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of devices to be included in a test run.')),
    ]),
  }),
  v.description(
    'Represents the device filters used in a test run and the maximum number of devices to be included in the run. It is passed in as the <code>deviceSelectionConfiguration</code> request parameter in <a>ScheduleRun</a>.',
  ),
)

export type DeviceSelectionConfiguration = v.InferOutput<typeof DeviceSelectionConfigurationSchema>

export const AccountsCleanupSchema = v.boolean()

export type AccountsCleanup = v.InferOutput<typeof AccountsCleanupSchema>

export const AppPackagesCleanupSchema = v.boolean()

export type AppPackagesCleanup = v.InferOutput<typeof AppPackagesCleanupSchema>

export const ExecutionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      jobTimeoutMinutes: v.intersect([
        JobTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description('The number of minutes a test run executes before it times out.'),
        ),
      ]),
      accountsCleanup: v.intersect([
        AccountsCleanupSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if account cleanup is enabled at the beginning of the test. Otherwise, false.',
          ),
        ),
      ]),
      appPackagesCleanup: v.intersect([
        AppPackagesCleanupSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if app package cleanup is enabled at the beginning of the test. Otherwise, false.',
          ),
        ),
      ]),
      videoCapture: v.intersect([
        VideoCaptureSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to true to enable video capture. Otherwise, set to false. The default is true.',
          ),
        ),
      ]),
      skipAppResign: v.intersect([
        SkipAppResignSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents configuration information about a test run, such as the execution timeout (in minutes).',
  ),
)

export type ExecutionConfiguration = v.InferOutput<typeof ExecutionConfigurationSchema>

export const ScheduleRunRequestSchema = v.pipe(
  v.object({
    projectArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The ARN of the project for the run to be scheduled.')),
    ]),
    appArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an application package to run tests against, created with <a>CreateUpload</a>. See <a>ListUploads</a>.',
          ),
        ),
      ]),
    ),
    devicePoolArn: v.optional(
      v.intersect([
        AmazonResourceNameSchema,
        v.pipe(v.any(), v.description('The ARN of the device pool for the run to be scheduled.')),
      ]),
    ),
    deviceSelectionConfiguration: v.optional(
      v.intersect([
        DeviceSelectionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filter criteria used to dynamically select a set of devices for a test run and the maximum number of devices to be included in the run.</p> <p>Either <b> <code>devicePoolArn</code> </b> or <b> <code>deviceSelectionConfiguration</code> </b> is required in a request.</p>',
          ),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name for the run to be scheduled.')),
      ]),
    ),
    test: v.intersect([
      ScheduleRunTestSchema,
      v.pipe(v.any(), v.description('Information about the test for the run to be scheduled.')),
    ]),
    configuration: v.optional(
      v.intersect([
        ScheduleRunConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Information about the settings for the run to be scheduled.'),
        ),
      ]),
    ),
    executionConfiguration: v.optional(
      v.intersect([
        ExecutionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies configuration information about a test run, such as the execution timeout (in minutes).',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the schedule run operation.'),
)

export type ScheduleRunRequest = v.InferOutput<typeof ScheduleRunRequestSchema>

export const IdempotencyExceptionSchema = v.any()

export type IdempotencyException = v.InferOutput<typeof IdempotencyExceptionSchema>

export const StopJobResultSchema = v.partial(
  v.object({
    job: v.intersect([JobSchema, v.pipe(v.any(), v.description('The job that was stopped.'))]),
  }),
)

export type StopJobResult = v.InferOutput<typeof StopJobResultSchema>

export const StopJobRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('Represents the Amazon Resource Name (ARN) of the Device Farm job to stop.'),
    ),
  ]),
})

export type StopJobRequest = v.InferOutput<typeof StopJobRequestSchema>

export const StopRemoteAccessSessionResultSchema = v.pipe(
  v.partial(
    v.object({
      remoteAccessSession: v.intersect([
        RemoteAccessSessionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container that represents the metadata from the service about the remote access session you are stopping.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the response from the server that describes the remote access session when AWS Device Farm stops the session.',
  ),
)

export type StopRemoteAccessSessionResult = v.InferOutput<
  typeof StopRemoteAccessSessionResultSchema
>

export const StopRemoteAccessSessionRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the remote access session to stop.'),
      ),
    ]),
  }),
  v.description('Represents the request to stop the remote access session.'),
)

export type StopRemoteAccessSessionRequest = v.InferOutput<
  typeof StopRemoteAccessSessionRequestSchema
>

export const StopRunResultSchema = v.pipe(
  v.partial(
    v.object({
      run: v.intersect([RunSchema, v.pipe(v.any(), v.description('The run that was stopped.'))]),
    }),
  ),
  v.description('Represents the results of your stop run attempt.'),
  v.metadata({ examples: [{ run: {} }] }),
)

export type StopRunResult = v.InferOutput<typeof StopRunResultSchema>

export const StopRunRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('Represents the Amazon Resource Name (ARN) of the Device Farm run to stop.'),
      ),
    ]),
  }),
  v.description('Represents the request to stop a specific run.'),
)

export type StopRunRequest = v.InferOutput<typeof StopRunRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource or resources to which to add tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const TagPolicyExceptionSchema = v.any()

export type TagPolicyException = v.InferOutput<typeof TagPolicyExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.maxLength(150))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource or resources from which to delete tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDeviceInstanceResultSchema = v.partial(
  v.object({
    deviceInstance: v.intersect([
      DeviceInstanceSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your device instance.'),
      ),
    ]),
  }),
)

export type UpdateDeviceInstanceResult = v.InferOutput<typeof UpdateDeviceInstanceResultSchema>

export const UpdateDeviceInstanceRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the device instance.')),
  ]),
  profileArn: v.optional(
    v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the profile that you want to associate with the device instance.',
        ),
      ),
    ]),
  ),
  labels: v.optional(
    v.intersect([
      InstanceLabelsSchema,
      v.pipe(
        v.any(),
        v.description('An array of strings that you want to associate with the device instance.'),
      ),
    ]),
  ),
})

export type UpdateDeviceInstanceRequest = v.InferOutput<typeof UpdateDeviceInstanceRequestSchema>

export const UpdateDevicePoolResultSchema = v.pipe(
  v.partial(
    v.object({
      devicePool: v.intersect([
        DevicePoolSchema,
        v.pipe(v.any(), v.description('The device pool you just updated.')),
      ]),
    }),
  ),
  v.description('Represents the result of an update device pool request.'),
  v.metadata({ examples: [{ devicePool: {} }] }),
)

export type UpdateDevicePoolResult = v.InferOutput<typeof UpdateDevicePoolResultSchema>

export const UpdateDevicePoolRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Device Farm device pool to update.'),
      ),
    ]),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description('A string that represents the name of the device pool to update.'),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('A description of the device pool to update.')),
      ]),
    ),
    rules: v.optional(
      v.intersect([
        RulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the rules to modify for the device pool. Updating rules is optional. If you update rules for your request, the update replaces the existing rules.',
          ),
        ),
      ]),
    ),
    maxDevices: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and that meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p> <p>If you use this parameter in your request, you cannot use the <code>clearMaxDevices</code> parameter in the same request.</p>',
          ),
        ),
      ]),
    ),
    clearMaxDevices: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets whether the <code>maxDevices</code> parameter applies to your device pool. If you set this parameter to <code>true</code>, the <code>maxDevices</code> parameter does not apply, and Device Farm does not limit the number of devices that it adds to your device pool. In this case, Device Farm adds all available devices that meet the criteria specified in the <code>rules</code> parameter.</p> <p>If you use this parameter in your request, you cannot use the <code>maxDevices</code> parameter in the same request.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the update device pool operation.'),
)

export type UpdateDevicePoolRequest = v.InferOutput<typeof UpdateDevicePoolRequestSchema>

export const UpdateInstanceProfileResultSchema = v.partial(
  v.object({
    instanceProfile: v.intersect([
      InstanceProfileSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your instance profile.'),
      ),
    ]),
  }),
)

export type UpdateInstanceProfileResult = v.InferOutput<typeof UpdateInstanceProfileResultSchema>

export const UpdateInstanceProfileRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the instance profile.')),
  ]),
  name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The updated name for your instance profile.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The updated description for your instance profile.')),
    ]),
  ),
  packageCleanup: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated choice for whether you want to specify package cleanup. The default value is <code>false</code> for private devices.',
        ),
      ),
    ]),
  ),
  excludeAppPackagesFromCleanup: v.optional(
    v.intersect([
      PackageIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run is over.</p> <p>The list of packages is only considered if you set <code>packageCleanup</code> to <code>true</code>.</p>',
        ),
      ),
    ]),
  ),
  rebootAfterUse: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated choice for whether you want to reboot the device after use. The default value is <code>true</code>.',
        ),
      ),
    ]),
  ),
})

export type UpdateInstanceProfileRequest = v.InferOutput<typeof UpdateInstanceProfileRequestSchema>

export const UpdateNetworkProfileResultSchema = v.partial(
  v.object({
    networkProfile: v.intersect([
      NetworkProfileSchema,
      v.pipe(v.any(), v.description('A list of the available network profiles.')),
    ]),
  }),
)

export type UpdateNetworkProfileResult = v.InferOutput<typeof UpdateNetworkProfileResultSchema>

export const UpdateNetworkProfileRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the project for which you want to update network profile settings.',
      ),
    ),
  ]),
  name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the network profile about which you are returning information.'),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The description of the network profile about which you are returning information.',
        ),
      ),
    ]),
  ),
  type: v.optional(
    v.intersect([
      NetworkProfileTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of network profile to return information about. Valid values are listed here.',
        ),
      ),
    ]),
  ),
  uplinkBandwidthBits: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        ),
      ),
    ]),
  ),
  downlinkBandwidthBits: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        ),
      ),
    ]),
  ),
  uplinkDelayMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  downlinkDelayMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  uplinkJitterMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  downlinkJitterMs: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        ),
      ),
    ]),
  ),
  uplinkLossPercent: v.optional(
    v.intersect([
      PercentIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
        ),
      ),
    ]),
  ),
  downlinkLossPercent: v.optional(
    v.intersect([
      PercentIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Proportion of received packets that fail to arrive from 0 to 100 percent.'),
      ),
    ]),
  ),
})

export type UpdateNetworkProfileRequest = v.InferOutput<typeof UpdateNetworkProfileRequestSchema>

export const UpdateProjectResultSchema = v.pipe(
  v.partial(
    v.object({
      project: v.intersect([
        ProjectSchema,
        v.pipe(v.any(), v.description('The project to update.')),
      ]),
    }),
  ),
  v.description('Represents the result of an update project request.'),
  v.metadata({
    examples: [
      {
        project: {
          name: 'NewName',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:8f75187d-101e-4625-accc-12345EXAMPLE',
          created: '1448400709.927',
        },
      },
    ],
  }),
)

export type UpdateProjectResult = v.InferOutput<typeof UpdateProjectResultSchema>

export const UpdateProjectRequestSchema = v.pipe(
  v.object({
    arn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the project whose name to update.'),
      ),
    ]),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that represents the new name of the project that you are updating.',
          ),
        ),
      ]),
    ),
    defaultJobTimeoutMinutes: v.optional(
      v.intersect([
        JobTimeoutMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of minutes a test run in the project executes before it times out.',
          ),
        ),
      ]),
    ),
    vpcConfig: v.optional(
      v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description('The VPC security groups and subnets that are attached to a project.'),
        ),
      ]),
    ),
  }),
  v.description('Represents a request to the update project operation.'),
)

export type UpdateProjectRequest = v.InferOutput<typeof UpdateProjectRequestSchema>

export const UpdateTestGridProjectResultSchema = v.partial(
  v.object({
    testGridProject: v.intersect([
      TestGridProjectSchema,
      v.pipe(v.any(), v.description('The project, including updated information.')),
    ]),
  }),
)

export type UpdateTestGridProjectResult = v.InferOutput<typeof UpdateTestGridProjectResultSchema>

export const UpdateTestGridProjectRequestSchema = v.object({
  projectArn: v.intersect([
    DeviceFarmArnSchema,
    v.pipe(v.any(), v.description('ARN of the project to update.')),
  ]),
  name: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('Human-readable name for the project.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      ResourceDescriptionSchema,
      v.pipe(v.any(), v.description('Human-readable description for the project.')),
    ]),
  ),
  vpcConfig: v.optional(
    v.intersect([
      TestGridVpcConfigSchema,
      v.pipe(
        v.any(),
        v.description('The VPC security groups and subnets that are attached to a project.'),
      ),
    ]),
  ),
})

export type UpdateTestGridProjectRequest = v.InferOutput<typeof UpdateTestGridProjectRequestSchema>

export const UpdateUploadResultSchema = v.partial(
  v.object({
    upload: v.intersect([
      UploadSchema,
      v.pipe(v.any(), v.description('A test spec uploaded to Device Farm.')),
    ]),
  }),
)

export type UpdateUploadResult = v.InferOutput<typeof UpdateUploadResultSchema>

export const UpdateUploadRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the uploaded test spec.')),
  ]),
  name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The upload's test spec file name. The name must not contain any forward slashes (/). The test spec file name must end with the <code>.yaml</code> or <code>.yml</code> file extension.",
        ),
      ),
    ]),
  ),
  contentType: v.optional(
    v.intersect([
      ContentTypeSchema,
      v.pipe(
        v.any(),
        v.description("The upload's content type (for example, <code>application/x-yaml</code>)."),
      ),
    ]),
  ),
  editContent: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Set to true if the YAML file has changed and must be updated. Otherwise, set to false.',
        ),
      ),
    ]),
  ),
})

export type UpdateUploadRequest = v.InferOutput<typeof UpdateUploadRequestSchema>

export const UpdateVPCEConfigurationResultSchema = v.partial(
  v.object({
    vpceConfiguration: v.intersect([
      VPCEConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about your VPC endpoint configuration.'),
      ),
    ]),
  }),
)

export type UpdateVPCEConfigurationResult = v.InferOutput<
  typeof UpdateVPCEConfigurationResultSchema
>

export const UpdateVPCEConfigurationRequestSchema = v.object({
  arn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to update.',
      ),
    ),
  ]),
  vpceConfigurationName: v.optional(
    v.intersect([
      VPCEConfigurationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
        ),
      ),
    ]),
  ),
  vpceServiceName: v.optional(
    v.intersect([
      VPCEServiceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
        ),
      ),
    ]),
  ),
  serviceDnsName: v.optional(
    v.intersect([
      ServiceDnsNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DNS (domain) name used to connect to your private service in your VPC. The DNS name must not already be in use on the internet.',
        ),
      ),
    ]),
  ),
  vpceConfigurationDescription: v.optional(
    v.intersect([
      VPCEConfigurationDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional description that provides details about your VPC endpoint configuration.',
        ),
      ),
    ]),
  ),
})

export type UpdateVPCEConfigurationRequest = v.InferOutput<
  typeof UpdateVPCEConfigurationRequestSchema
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

export const postXAmzTargetDeviceFarm20150623CreateDevicePoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateDevicePool'),
  }),
  json: CreateDevicePoolRequestSchema,
  response: CreateDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateInstanceProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateInstanceProfile'),
  }),
  json: CreateInstanceProfileRequestSchema,
  response: CreateInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateNetworkProfile'),
  }),
  json: CreateNetworkProfileRequestSchema,
  response: CreateNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateProject'),
  }),
  json: CreateProjectRequestSchema,
  response: CreateProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateRemoteAccessSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateRemoteAccessSession'),
  }),
  json: CreateRemoteAccessSessionRequestSchema,
  response: CreateRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateTestGridProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateTestGridProject'),
  }),
  json: CreateTestGridProjectRequestSchema,
  response: CreateTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateTestGridUrlHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateTestGridUrl'),
  }),
  json: CreateTestGridUrlRequestSchema,
  response: CreateTestGridUrlResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateUploadHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateUpload'),
  }),
  json: CreateUploadRequestSchema,
  response: CreateUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623CreateVPCEConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.CreateVPCEConfiguration'),
  }),
  json: CreateVPCEConfigurationRequestSchema,
  response: CreateVPCEConfigurationResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteDevicePoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteDevicePool'),
  }),
  json: DeleteDevicePoolRequestSchema,
  response: DeleteDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteInstanceProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteInstanceProfile'),
  }),
  json: DeleteInstanceProfileRequestSchema,
  response: DeleteInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteNetworkProfile'),
  }),
  json: DeleteNetworkProfileRequestSchema,
  response: DeleteNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteProject'),
  }),
  json: DeleteProjectRequestSchema,
  response: DeleteProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteRemoteAccessSession'),
  }),
  json: DeleteRemoteAccessSessionRequestSchema,
  response: DeleteRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteRun'),
  }),
  json: DeleteRunRequestSchema,
  response: DeleteRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteTestGridProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteTestGridProject'),
  }),
  json: DeleteTestGridProjectRequestSchema,
  response: DeleteTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteUploadHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteUpload'),
  }),
  json: DeleteUploadRequestSchema,
  response: DeleteUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623DeleteVPCEConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.DeleteVPCEConfiguration'),
  }),
  json: DeleteVPCEConfigurationRequestSchema,
  response: DeleteVPCEConfigurationResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetAccountSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetAccountSettings'),
  }),
  json: GetAccountSettingsRequestSchema,
  response: GetAccountSettingsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDeviceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetDevice'),
  }),
  json: GetDeviceRequestSchema,
  response: GetDeviceResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDeviceInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetDeviceInstance'),
  }),
  json: GetDeviceInstanceRequestSchema,
  response: GetDeviceInstanceResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDevicePoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetDevicePool'),
  }),
  json: GetDevicePoolRequestSchema,
  response: GetDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetDevicePoolCompatibility'),
  }),
  json: GetDevicePoolCompatibilityRequestSchema,
  response: GetDevicePoolCompatibilityResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetInstanceProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetInstanceProfile'),
  }),
  json: GetInstanceProfileRequestSchema,
  response: GetInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetJob'),
  }),
  json: GetJobRequestSchema,
  response: GetJobResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetNetworkProfile'),
  }),
  json: GetNetworkProfileRequestSchema,
  response: GetNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetOfferingStatusHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetOfferingStatus'),
  }),
  json: GetOfferingStatusRequestSchema,
  response: GetOfferingStatusResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetProject'),
  }),
  json: GetProjectRequestSchema,
  response: GetProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetRemoteAccessSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetRemoteAccessSession'),
  }),
  json: GetRemoteAccessSessionRequestSchema,
  response: GetRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetRun'),
  }),
  json: GetRunRequestSchema,
  response: GetRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetSuiteHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetSuite'),
  }),
  json: GetSuiteRequestSchema,
  response: GetSuiteResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetTestHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetTest'),
  }),
  json: GetTestRequestSchema,
  response: GetTestResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetTestGridProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetTestGridProject'),
  }),
  json: GetTestGridProjectRequestSchema,
  response: GetTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetTestGridSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetTestGridSession'),
  }),
  json: GetTestGridSessionRequestSchema,
  response: GetTestGridSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetUploadHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetUpload'),
  }),
  json: GetUploadRequestSchema,
  response: GetUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623GetVPCEConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.GetVPCEConfiguration'),
  }),
  json: GetVPCEConfigurationRequestSchema,
  response: GetVPCEConfigurationResultSchema,
})

export const postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.InstallToRemoteAccessSession'),
  }),
  json: InstallToRemoteAccessSessionRequestSchema,
  response: InstallToRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListArtifactsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListArtifacts'),
  }),
  json: ListArtifactsRequestSchema,
  response: ListArtifactsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListDeviceInstancesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListDeviceInstances'),
  }),
  json: ListDeviceInstancesRequestSchema,
  response: ListDeviceInstancesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListDevicePoolsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListDevicePools'),
  }),
  json: ListDevicePoolsRequestSchema,
  response: ListDevicePoolsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListDevicesHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListDevices'),
  }),
  json: ListDevicesRequestSchema,
  response: ListDevicesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListInstanceProfilesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListInstanceProfiles'),
  }),
  json: ListInstanceProfilesRequestSchema,
  response: ListInstanceProfilesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListJobsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListJobs'),
  }),
  json: ListJobsRequestSchema,
  response: ListJobsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListNetworkProfilesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListNetworkProfiles'),
  }),
  json: ListNetworkProfilesRequestSchema,
  response: ListNetworkProfilesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListOfferingPromotionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListOfferingPromotions'),
  }),
  json: ListOfferingPromotionsRequestSchema,
  response: ListOfferingPromotionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListOfferingTransactionsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListOfferingTransactions'),
  }),
  json: ListOfferingTransactionsRequestSchema,
  response: ListOfferingTransactionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListOfferingsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListOfferings'),
  }),
  json: ListOfferingsRequestSchema,
  response: ListOfferingsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListProjectsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListProjects'),
  }),
  json: ListProjectsRequestSchema,
  response: ListProjectsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListRemoteAccessSessionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListRemoteAccessSessions'),
  }),
  json: ListRemoteAccessSessionsRequestSchema,
  response: ListRemoteAccessSessionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListRunsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListRuns'),
  }),
  json: ListRunsRequestSchema,
  response: ListRunsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListSamplesHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListSamples'),
  }),
  json: ListSamplesRequestSchema,
  response: ListSamplesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListSuitesHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListSuites'),
  }),
  json: ListSuitesRequestSchema,
  response: ListSuitesResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridProjectsHandler = defineHandler({
  query: v.partial(v.object({ maxResult: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListTestGridProjects'),
  }),
  json: ListTestGridProjectsRequestSchema,
  response: ListTestGridProjectsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionActionsHandler = defineHandler({
  query: v.partial(v.object({ maxResult: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListTestGridSessionActions'),
  }),
  json: ListTestGridSessionActionsRequestSchema,
  response: ListTestGridSessionActionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsHandler = defineHandler({
  query: v.partial(v.object({ maxResult: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListTestGridSessionArtifacts'),
  }),
  json: ListTestGridSessionArtifactsRequestSchema,
  response: ListTestGridSessionArtifactsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionsHandler = defineHandler({
  query: v.partial(v.object({ maxResult: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListTestGridSessions'),
  }),
  json: ListTestGridSessionsRequestSchema,
  response: ListTestGridSessionsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListTestsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListTests'),
  }),
  json: ListTestsRequestSchema,
  response: ListTestsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListUniqueProblemsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListUniqueProblems'),
  }),
  json: ListUniqueProblemsRequestSchema,
  response: ListUniqueProblemsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListUploadsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListUploads'),
  }),
  json: ListUploadsRequestSchema,
  response: ListUploadsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ListVPCEConfigurationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ListVPCEConfigurations'),
  }),
  json: ListVPCEConfigurationsRequestSchema,
  response: ListVPCEConfigurationsResultSchema,
})

export const postXAmzTargetDeviceFarm20150623PurchaseOfferingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.PurchaseOffering'),
  }),
  json: PurchaseOfferingRequestSchema,
  response: PurchaseOfferingResultSchema,
})

export const postXAmzTargetDeviceFarm20150623RenewOfferingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.RenewOffering'),
  }),
  json: RenewOfferingRequestSchema,
  response: RenewOfferingResultSchema,
})

export const postXAmzTargetDeviceFarm20150623ScheduleRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.ScheduleRun'),
  }),
  json: ScheduleRunRequestSchema,
  response: ScheduleRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623StopJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.StopJob'),
  }),
  json: StopJobRequestSchema,
  response: StopJobResultSchema,
})

export const postXAmzTargetDeviceFarm20150623StopRemoteAccessSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.StopRemoteAccessSession'),
  }),
  json: StopRemoteAccessSessionRequestSchema,
  response: StopRemoteAccessSessionResultSchema,
})

export const postXAmzTargetDeviceFarm20150623StopRunHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.StopRun'),
  }),
  json: StopRunRequestSchema,
  response: StopRunResultSchema,
})

export const postXAmzTargetDeviceFarm20150623TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetDeviceFarm20150623UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateDeviceInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateDeviceInstance'),
  }),
  json: UpdateDeviceInstanceRequestSchema,
  response: UpdateDeviceInstanceResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateDevicePoolHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateDevicePool'),
  }),
  json: UpdateDevicePoolRequestSchema,
  response: UpdateDevicePoolResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateInstanceProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateInstanceProfile'),
  }),
  json: UpdateInstanceProfileRequestSchema,
  response: UpdateInstanceProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateNetworkProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateNetworkProfile'),
  }),
  json: UpdateNetworkProfileRequestSchema,
  response: UpdateNetworkProfileResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateProject'),
  }),
  json: UpdateProjectRequestSchema,
  response: UpdateProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateTestGridProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateTestGridProject'),
  }),
  json: UpdateTestGridProjectRequestSchema,
  response: UpdateTestGridProjectResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateUploadHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateUpload'),
  }),
  json: UpdateUploadRequestSchema,
  response: UpdateUploadResultSchema,
})

export const postXAmzTargetDeviceFarm20150623UpdateVPCEConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DeviceFarm_20150623.UpdateVPCEConfiguration'),
  }),
  json: UpdateVPCEConfigurationRequestSchema,
  response: UpdateVPCEConfigurationResultSchema,
})
